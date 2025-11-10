/* eslint-disable custom/prefer-named-export */

export type Expand<T> = { [K in keyof T]: T[K] }

export type OmitExpand<T, K extends keyof T> = Expand<{
  [P in Exclude<keyof T, K>]: T[P]
}>
