import type { Roles } from '~/enums'

// Access
export interface UserAccessResponse {
  ssoId: string
  username: string
  email: string
  fullname: string
  role: Roles | (string & {})
  profile: {
    typeAcc: string
    positions: string[]
    certificates: {
      id: string
      path: string
    }[]
  }
}

export interface UserAccessPayload {
  fullName: string
  typeAcc: string
  role: string
  positions?: string[]
  certificates?: { path: string }[]
  acc: {
    username: string
    email: string
    password?: string
    password_confirmation?: string
  }
}

// Roles
export interface RoleResponse {
  id: string
  name: string
}

export interface RoleDetailResponse {
  id: string
  name: string
  role: string
  permissions: RolePermission[]
  allPermission: RolePermission[]
}

export interface RolePermission {
  id: string
  name: string
  appType: string
  category: string
  isChecked: boolean
  restrict: {
    permissions: string[]
  }
}
