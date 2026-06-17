import type { HttpContext } from '@adonisjs/core/http'
import Competition from '#models/competition'
import Participant from '#models/participant'
import Match from '#models/match'

export default class BracketsController {
  async index({ inertia }: HttpContext) {
    const competitions = await Competition.query().orderBy('name', 'asc')
    return inertia.render('bracket/index', { competitions })
  }

  async show({ params, inertia }: HttpContext) {
    const competition = await Competition.findOrFail(params.id)
    const matches = await Match.query()
      .where('competitionId', competition.id)
      .preload('playerRed')
      .preload('playerBlue')
      .preload('winner')
      .orderBy('roundNo', 'asc')
      .orderBy('matchNo', 'asc')

    const participants = await Participant.query()
      .where('competitionId', competition.id)
      .where('isApproved', true)

    if (competition.system === 'single_elimination') {
      // Group matches by roundNo
      const roundsMap: Record<number, any[]> = {}
      for (const match of matches) {
        if (!roundsMap[match.roundNo]) {
          roundsMap[match.roundNo] = []
        }
        roundsMap[match.roundNo].push(match)
      }

      const rounds = Object.keys(roundsMap).map((rNo) => {
        const roundNum = Number(rNo)
        let label = `Ronde ${roundNum}`
        const totalRounds = Object.keys(roundsMap).length
        
        // Let's give nice labels to final rounds
        if (roundNum === totalRounds) label = 'Final'
        else if (roundNum === totalRounds - 1) label = 'Semifinal'
        else if (roundNum === totalRounds - 2) label = 'Perempat Final'

        return {
          roundNo: roundNum,
          label,
          matches: roundsMap[roundNum],
        }
      })

      return inertia.render('bracket/show', {
        competition,
        rounds,
        participants,
        matches,
      })
    } else {
      // Round Robin (Setengah Kompetisi)
      // Group matches by roundNo (pekan)
      const roundsMap: Record<number, any[]> = {}
      for (const match of matches) {
        if (!roundsMap[match.roundNo]) {
          roundsMap[match.roundNo] = []
        }
        roundsMap[match.roundNo].push(match)
      }

      const rounds = Object.keys(roundsMap).map((rNo) => {
        const roundNum = Number(rNo)
        return {
          roundNo: roundNum,
          label: `Pekan ${roundNum}`,
          matches: roundsMap[roundNum],
        }
      })

      // Calculate standings (Klasemen)
      const standingsMap: Record<number, {
        id: number
        name: string
        played: number
        won: number
        drawn: number
        lost: number
        goalsFor: number
        goalsAgainst: number
        points: number
      }> = {}

      for (const p of participants) {
        standingsMap[p.id] = {
          id: p.id,
          name: p.name,
          played: 0,
          won: 0,
          drawn: 0,
          lost: 0,
          goalsFor: 0,
          goalsAgainst: 0,
          points: 0,
        }
      }

      for (const match of matches) {
        if (match.status !== 'completed' || !match.playerRedId || !match.playerBlueId) {
          continue
        }

        const redId = match.playerRedId
        const blueId = match.playerBlueId

        if (!standingsMap[redId] || !standingsMap[blueId]) continue

        standingsMap[redId].played++
        standingsMap[blueId].played++

        const redScore = match.playerRedScore || 0
        const blueScore = match.playerBlueScore || 0

        standingsMap[redId].goalsFor += redScore
        standingsMap[redId].goalsAgainst += blueScore
        standingsMap[blueId].goalsFor += blueScore
        standingsMap[blueId].goalsAgainst += redScore

        if (redScore > blueScore) {
          standingsMap[redId].won++
          standingsMap[redId].points += 3
          standingsMap[blueId].lost++
        } else if (blueScore > redScore) {
          standingsMap[blueId].won++
          standingsMap[blueId].points += 3
          standingsMap[redId].lost++
        } else {
          standingsMap[redId].drawn++
          standingsMap[redId].points += 1
          standingsMap[blueId].drawn++
          standingsMap[blueId].points += 1
        }
      }

      const standings = Object.values(standingsMap).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points
        const goalDiffA = a.goalsFor - a.goalsAgainst
        const goalDiffB = b.goalsFor - b.goalsAgainst
        if (goalDiffB !== goalDiffA) return goalDiffB - goalDiffA
        return b.goalsFor - a.goalsFor
      })

      return inertia.render('bracket/show', {
        competition,
        rounds,
        participants,
        standings,
      })
    }
  }

  async generate({ params, response, session }: HttpContext) {
    const competition = await Competition.findOrFail(params.id)

    // Check if matches already exist
    const existingMatches = await Match.query().where('competitionId', competition.id).first()
    if (existingMatches) {
      session.flash('error', 'Bagan sudah pernah di-generate! Reset terlebih dahulu untuk membuat ulang.')
      return response.redirect().back()
    }

    const participants = await Participant.query()
      .where('competitionId', competition.id)
      .where('isApproved', true)
      .orderBy('id', 'asc')

    if (participants.length < 2) {
      session.flash('error', 'Minimal diperlukan 2 peserta untuk membuat bagan!')
      return response.redirect().back()
    }

    if (competition.system === 'single_elimination') {
      // 1. Calculate P (smallest power of 2 >= N)
      const n = participants.length
      let p = 2
      while (p < n) {
        p *= 2
      }

      // Create all match slots
      const totalRounds = Math.log2(p)
      let matchNo = 1
      const matchMap: Record<string, Match> = {}

      // Generate nodes for all rounds
      for (let r = 1; r <= totalRounds; r++) {
        const matchesInRound = p / Math.pow(2, r)

        // Create main matches
        for (let m = 0; m < matchesInRound; m++) {
          const stage = r === totalRounds ? 'Final' : r === totalRounds - 1 ? 'Semifinal' : `Ronde ${r}`
          const match = await Match.create({
            competitionId: competition.id,
            matchNo: matchNo++,
            roundNo: r,
            stage,
            status: 'scheduled',
          })
          matchMap[`${r}:${m}`] = match
        }

        // If it is Semifinal, create Third-place match
        if (r === totalRounds - 1) {
          const matchThird = await Match.create({
            competitionId: competition.id,
            matchNo: matchNo++, // Third place gets its own number
            roundNo: totalRounds, // Put it in final round
            stage: 'Perebutan Juara 3',
            status: 'scheduled',
          })
          matchMap[`third`] = matchThird
        }
      }

      // Wire next matches in the tree
      for (let r = 1; r < totalRounds; r++) {
        const matchesInRound = p / Math.pow(2, r)
        for (let m = 0; m < matchesInRound; m++) {
          const currentMatch = matchMap[`${r}:${m}`]
          const nextMatchIndex = Math.floor(m / 2)
          const nextMatchSide = m % 2 === 0 ? 'RED' : 'BLUE'
          const nextMatch = matchMap[`${r + 1}:${nextMatchIndex}`]

          currentMatch.nextMatchId = nextMatch.id
          currentMatch.nextMatchSide = nextMatchSide

          // If this is Semifinal, wire losers to Third-place match
          if (r === totalRounds - 1) {
            const thirdMatch = matchMap[`third`]
            currentMatch.loserNextMatchId = thirdMatch.id
            currentMatch.loserNextMatchSide = nextMatchSide
          }

          await currentMatch.save()
        }
      }

      // Assign participants to Round 1 matches
      const round1MatchesCount = p / 2
      for (let m = 0; m < round1MatchesCount; m++) {
        const match = matchMap[`1:${m}`]
        const playerRedIndex = m * 2
        const playerBlueIndex = m * 2 + 1

        if (playerRedIndex < n) {
          match.playerRedId = participants[playerRedIndex].id
        }
        if (playerBlueIndex < n) {
          match.playerBlueId = participants[playerBlueIndex].id
        }

        await match.save()
      }

      // Resolve byes recursively
      await this.resolveByes(competition.id)
    } else {
      // Round Robin (Setengah Kompetisi)
      const list = [...participants]
      if (list.length % 2 === 1) {
        list.push(null as any) // Add bye placeholder
      }

      const numPeriods = list.length - 1
      const matchesPerPeriod = list.length / 2
      let matchNo = 1

      for (let period = 0; period < numPeriods; period++) {
        for (let matchIdx = 0; matchIdx < matchesPerPeriod; matchIdx++) {
          const home = (period + matchIdx) % (list.length - 1)
          let away = (list.length - 1 - matchIdx + period) % (list.length - 1)
          if (matchIdx === 0) {
            away = list.length - 1
          }

          const playerRed = list[home]
          const playerBlue = list[away]

          if (playerRed !== null && playerBlue !== null) {
            await Match.create({
              competitionId: competition.id,
              matchNo: matchNo++,
              roundNo: period + 1,
              stage: `Pekan ${period + 1}`,
              status: 'scheduled',
              playerRedId: playerRed.id,
              playerBlueId: playerBlue.id,
            })
          }
        }
      }
    }

    session.flash('success', 'Bagan pertandingan berhasil dibuat!')
    return response.redirect().back()
  }

  async reset({ params, response, session }: HttpContext) {
    const competition = await Competition.findOrFail(params.id)
    await Match.query().where('competitionId', competition.id).delete()

    session.flash('success', 'Bagan berhasil direset!')
    return response.redirect().back()
  }

  async updateMatch({ params, request, response, session }: HttpContext) {
    const match = await Match.findOrFail(params.matchId)
    const data = request.only(['playerRedScore', 'playerBlueScore', 'status', 'winnerId'])

    if (data.status === 'completed') {
      if (data.playerRedScore === undefined || data.playerBlueScore === undefined) {
        session.flash('error', 'Skor kedua pemain wajib diisi jika status Selesai!')
        return response.redirect().back()
      }

      const redScore = Number(data.playerRedScore)
      const blueScore = Number(data.playerBlueScore)

      match.playerRedScore = redScore
      match.playerBlueScore = blueScore
      match.status = 'completed'

      // Automatically determine winner if not provided (especially for single elimination)
      const competition = await Competition.findOrFail(match.competitionId)
      if (competition.system === 'single_elimination') {
        if (redScore > blueScore) {
          match.winnerId = match.playerRedId
        } else if (blueScore > redScore) {
          match.winnerId = match.playerBlueId
        } else {
          session.flash('error', 'Sistem gugur tidak boleh seri! Harus ada pemenang.')
          return response.redirect().back()
        }
      } else {
        // Round Robin supports draws
        if (data.winnerId) {
          match.winnerId = Number(data.winnerId)
        } else if (redScore > blueScore) {
          match.winnerId = match.playerRedId
        } else if (blueScore > redScore) {
          match.winnerId = match.playerBlueId
        } else {
          match.winnerId = null // Draw
        }
      }

      await match.save()

      // If single elimination, advance the winner & loser (if applicable)
      if (competition.system === 'single_elimination' && match.winnerId) {
        // Advance Winner
        if (match.nextMatchId && match.nextMatchSide) {
          const nextMatch = await Match.findOrFail(match.nextMatchId)
          if (match.nextMatchSide === 'RED') {
            nextMatch.playerRedId = match.winnerId
          } else {
            nextMatch.playerBlueId = match.winnerId
          }
          await nextMatch.save()
        }

        // Advance Loser (for Semifinal -> Third-Place Match)
        if (match.loserNextMatchId && match.loserNextMatchSide) {
          const loserId = match.winnerId === match.playerRedId ? match.playerBlueId : match.playerRedId
          if (loserId) {
            const thirdMatch = await Match.findOrFail(match.loserNextMatchId)
            if (match.loserNextMatchSide === 'RED') {
              thirdMatch.playerRedId = loserId
            } else {
              thirdMatch.playerBlueId = loserId
            }
            await thirdMatch.save()
          }
        }

        // Re-resolve byes recursively to push the winner further if their next opponent is a bye
        await this.resolveByes(competition.id)
      }
    } else {
      // Scheduled / In Progress
      match.status = data.status || 'scheduled'
      match.playerRedScore = null
      match.playerBlueScore = null
      match.winnerId = null
      await match.save()
    }

    session.flash('success', 'Skor pertandingan berhasil diupdate!')
    return response.redirect().back()
  }

  // Recursive Bye Resolver helper
  private async resolveByes(competitionId: number) {
    let changed = true
    const maxIterations = 20
    let iteration = 0

    while (changed && iteration < maxIterations) {
      changed = false
      iteration++

      // Load all matches
      const matches = await Match.query()
        .where('competitionId', competitionId)
        .orderBy('roundNo', 'asc')
        .orderBy('matchNo', 'asc')

      const matchMap = new Map<number, Match>()
      for (const m of matches) {
        matchMap.set(m.id, m)
      }

      // Check which matches feed which targets
      const feedsMap: Record<number, { RED?: Match; BLUE?: Match }> = {}
      for (const m of matches) {
        if (m.nextMatchId) {
          if (!feedsMap[m.nextMatchId]) {
            feedsMap[m.nextMatchId] = {}
          }
          if (m.nextMatchSide === 'RED') {
            feedsMap[m.nextMatchId].RED = m
          } else if (m.nextMatchSide === 'BLUE') {
            feedsMap[m.nextMatchId].BLUE = m
          }
        }
      }

      for (const match of matches) {
        if (match.status !== 'scheduled') continue

        // Check if RED slot is empty and can never be filled
        const redFeed = feedsMap[match.id]?.RED
        const redIsDead = redFeed && redFeed.status === 'completed' && redFeed.winnerId === null
        const redSlotEmpty = match.playerRedId === null && (redFeed === undefined || redIsDead)

        // Check if BLUE slot is empty and can never be filled
        const blueFeed = feedsMap[match.id]?.BLUE
        const blueIsDead = blueFeed && blueFeed.status === 'completed' && blueFeed.winnerId === null
        const blueSlotEmpty = match.playerBlueId === null && (blueFeed === undefined || blueIsDead)

        // Case 1: Both slots empty -> Match completes with no winner
        if (redSlotEmpty && blueSlotEmpty) {
          match.status = 'completed'
          match.winnerId = null
          await match.save()
          changed = true
          continue
        }

        // Case 2: RED is present, BLUE is empty -> RED wins by bye
        if (match.playerRedId && blueSlotEmpty) {
          match.status = 'completed'
          match.winnerId = match.playerRedId
          await match.save()

          // Advance winner
          if (match.nextMatchId && match.nextMatchSide) {
            const nextMatch = matchMap.get(match.nextMatchId)
            if (nextMatch) {
              if (match.nextMatchSide === 'RED') {
                nextMatch.playerRedId = match.winnerId
              } else {
                nextMatch.playerBlueId = match.winnerId
              }
              await nextMatch.save()
            }
          }
          changed = true
          continue
        }

        // Case 3: BLUE is present, RED is empty -> BLUE wins by bye
        if (match.playerBlueId && redSlotEmpty) {
          match.status = 'completed'
          match.winnerId = match.playerBlueId
          await match.save()

          // Advance winner
          if (match.nextMatchId && match.nextMatchSide) {
            const nextMatch = matchMap.get(match.nextMatchId)
            if (nextMatch) {
              if (match.nextMatchSide === 'RED') {
                nextMatch.playerRedId = match.winnerId
              } else {
                nextMatch.playerBlueId = match.winnerId
              }
              await nextMatch.save()
            }
          }
          changed = true
          continue
        }
      }
    }
  }
}