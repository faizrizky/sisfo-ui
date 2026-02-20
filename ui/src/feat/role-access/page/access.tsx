interface RoleAccessConfig {
  route: [string, string, string]
}

export function withPermissionAccessPage(config?: RoleAccessConfig) {
  return () => (
    <div>
      <p>withPermissionAccessPage</p>
    </div>
  )
}
