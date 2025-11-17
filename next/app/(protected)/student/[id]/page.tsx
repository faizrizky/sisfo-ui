import type { ResponseNext } from '@sisfo-remake/ui/lib/type'
import { notFound } from 'next/navigation'
import { Container } from '@sisfo-remake/ui/container'
import { getStudent } from '@/feat/student/api'

interface StudentDetailAdminProps {
  name: string
}

interface StudentDetailModeratorProps {
  firstName: string
}

interface StudentDetailUserProps {
  lastName: string
}

// Component shown when the student has role = "admin"
// You may save this component in {entity}-{action}-{variant}.tsx
// Example:
// - Detail → `/feat/student/components/student-detail-admin.tsx`
// - Edit   → `/feat/student/components/student-edit-admin.tsx`
function StudentDetailAdmin(_: StudentDetailAdminProps) {
  return (
    <div>
      <p>StudentDetailAdmin: {_.name}</p>
    </div>
  )
}

// Component shown when the student has role = "moderator"
// You may save this component in {entity}-{action}-{variant}.tsx
// Example:
// - Detail → `/feat/student/components/student-detail-moderator.tsx`
// - Edit   → `/feat/student/components/student-edit-moderator.tsx`
function StudentDetailModerator(_: StudentDetailModeratorProps) {
  return (
    <div>
      <p>StudentDetailModerator</p>
    </div>
  )
}

// Component shown when the student has role = "user"
// You may save this component in {entity}-{action}-{variant}.tsx
// Example:
// - Detail → `/feat/student/components/student-detail-user.tsx`
// - Edit   → `/feat/student/components/student-edit-user.tsx`
function StudentDetailUser(_: StudentDetailUserProps) {
  return (
    <div>
      <p>StudentDetailUser</p>
    </div>
  )
}

export default async function StudentDetailPage({ params }: ResponseNext<{ id: string }>) {
  // Get the student ID from the route: /student/[id]
  const { id } = await params

  // Fetch student data from the API or database
  const { data: student } = await getStudent(id)

  // If there is no student with that ID → show 404 page
  if (!student) {
    return notFound()
  }

  // Mapping between student roles and the component we want to show
  // Example:
  // - student.role = "admin"     → StudentDetailAdmin
  // - student.role = "moderator" → StudentDetailModerator
  // - student.role = "user"      → StudentDetailUser
  const studentByType = {
    admin: () => <StudentDetailAdmin name={student.firstName} />,
    moderator: () => <StudentDetailModerator firstName={student.firstName} />,
    user: () => <StudentDetailUser lastName={student.lastName} />,
  }

  // Check if the student's role is supported in the mapping above
  // If the role is unknown (e.g., "superadmin"), return 404
  if (!Object.keys(studentByType).includes(student.role.toLowerCase())) {
    return notFound()
  }

  // Select the correct component based on the student's role
  // Example:
  // const StudentComponent = studentByType["admin"]
  const StudentComponent = studentByType[student.role]

  return (
    <Container headline='Detail'>
      <p>StudentDetailPage</p>

      {/* Render the matched component based on the role */}
      <StudentComponent />
    </Container>
  )
}
