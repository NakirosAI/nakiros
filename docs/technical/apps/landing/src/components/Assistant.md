# Assistant.tsx

**Path:** `apps/landing/src/components/Assistant.tsx`

React wrapper of the animated characters in `src/assistants`.

## Exports

### `Kind`

```ts
export type Kind = 'iris' | 'hestia' | 'hephaistos' | 'apollon';
```

Characters drawn on this page.

### `Pose`

```ts
export type Pose = 'awake' | 'waiting' | 'thinking' | 'flying' | 'ready' | 'sleeping';
```

Poses every character understands; each one plays its own version of them.

### `AssistantElement`

```ts
export interface AssistantElement extends HTMLElement {
  lookAt?(x: number, y: number): void;
  react?(): void;
  updateMotion?(): void;
  tick?(now: number): void;
}
```

Public surface of the web components in `@/assistants`.

### `Assistant`

```ts
export function Assistant({ kind, pose = 'awake', color = 'nakiros', bare, className, onElement }: Props)
```

One animated character. Its script loads when it comes near the screen, its eyes follow the pointer, and it stops drawing while it is out of sight.
