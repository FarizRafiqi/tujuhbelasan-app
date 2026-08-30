import '@adonisjs/inertia/types'

import type React from 'react'
import type { Prettify } from '@adonisjs/core/types/common'

type ExtractProps<T> =
  T extends React.FC<infer Props>
    ? Prettify<Omit<Props, 'children'>>
    : T extends React.Component<infer Props>
      ? Prettify<Omit<Props, 'children'>>
      : never

declare module '@adonisjs/inertia/types' {
  export interface InertiaPages {
    'ai/index': ExtractProps<(typeof import('../../inertia/pages/ai/index.tsx'))['default']>
    'auth/login': ExtractProps<(typeof import('../../inertia/pages/auth/login.tsx'))['default']>
    'auth/signup': ExtractProps<(typeof import('../../inertia/pages/auth/signup.tsx'))['default']>
    'bracket/index': ExtractProps<(typeof import('../../inertia/pages/bracket/index.tsx'))['default']>
    'bracket/show': ExtractProps<(typeof import('../../inertia/pages/bracket/show.tsx'))['default']>
    'budget/index': ExtractProps<(typeof import('../../inertia/pages/budget/index.tsx'))['default']>
    'committee/index': ExtractProps<(typeof import('../../inertia/pages/committee/index.tsx'))['default']>
    'competitions/index': ExtractProps<(typeof import('../../inertia/pages/competitions/index.tsx'))['default']>
    'competitions/show': ExtractProps<(typeof import('../../inertia/pages/competitions/show.tsx'))['default']>
    'errors/not_found': ExtractProps<(typeof import('../../inertia/pages/errors/not_found.tsx'))['default']>
    'errors/server_error': ExtractProps<(typeof import('../../inertia/pages/errors/server_error.tsx'))['default']>
    'home': ExtractProps<(typeof import('../../inertia/pages/home.tsx'))['default']>
    'landing': ExtractProps<(typeof import('../../inertia/pages/landing.tsx'))['default']>
    'proposal/index': ExtractProps<(typeof import('../../inertia/pages/proposal/index.tsx'))['default']>
    'settings/index': ExtractProps<(typeof import('../../inertia/pages/settings/index.tsx'))['default']>
    'test_extract': ExtractProps<(typeof import('../../inertia/pages/test_extract.ts'))['default']>
  }
}
