// React 18 + @react-three/fiber v8 JSX element augmentation.
// The R3F v8 renderer is intentionally paired with React 18 in package.json.
import type {ThreeElements} from '@react-three/fiber';

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

declare module 'react/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

export {};
