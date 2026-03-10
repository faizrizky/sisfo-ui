export const DEBOUNCED_MS = 400

export const FORM_CONSTANTS = {
  SELECT_PLACEHOLDER: 'Select item...',
  TEXTAREA_MIN_HEIGHT: 'min-h-[221px]',
  TABLE_MIN_WIDTH: 'min-w-50',
  EMPTY_STATE_TEXT: 'No data available',
  ADD_BUTTON_TEXT: 'Add',
  SUBMIT_BUTTON_TEXT: 'Submit',
  CANCEL_BUTTON_TEXT: 'Cancel',
  EMPTY_VALUE_DISPLAY: '-',
} as const

export const TABLE_STYLES = {
  NUMBER_COLUMN: 'w-20 max-w-20 min-w-20',
  ACTION_COLUMN: 'w-25 max-w-25 min-w-25',
  CELL_MIN_WIDTH: 'min-w-50',
} as const

export const FIELD_LAYOUT = {
  GRID_COLS: 2,
  CONTAINER_QUERY_SMALL: '@max-[555px]/field-group:grid-cols-1',
  CONTAINER_QUERY_MEDIUM: '@min-[555px]/field-group:grid-flow-col',
  CONTAINER_QUERY_LARGE: '@min-[1080px]/field-group',
} as const
