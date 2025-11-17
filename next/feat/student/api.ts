'use server'

import type { Pagination, ResponseBase } from '@sisfo-remake/ui/lib/type'
import type { Student, StudentPaginationResponseDTO, StudentResponseDTO } from '@/feat/student/dto'
import { qstring } from '@sisfo-remake/ui/lib/utils'
import { createResponseError, createResponseSuccess } from '@sisfo-remake/ui/lib/http'
import { createPagination } from '@/lib/helpers'
import { api } from '@/lib/axios'
import { getAllStudentsDTO } from '@/feat/student/dto'
import { ApiRoutes } from '@/config'

// Wrapping in try catch is a MUST
// → Always use try/catch when dealing with async API calls.
//   It helps prevent your app from crashing when a request fails.
export const getStudents = async (pagination?: Pagination) => {
  try {
    // Get the response. Give a type, REQUIRED
    // → By giving a type (StudentPaginationResponseDTO),
    //   TypeScript can check if the response data matches what we expect.
    //
    // PS: Ignore the query string, this is just an example using https://dummyjson.com
    const response = await api.get<StudentPaginationResponseDTO>(
      qstring(ApiRoutes.Student, {
        // → skip = (page - 1) * perPage
        //   Example: if page=2 and perPage=10, skip = 10 (starts from item #11)
        // → limit = how many items per page
        skip: (+(pagination?.page ?? 1) - 1) * +(pagination?.perPage ?? 10),
        limit: +(pagination?.perPage ?? 10),
      })
    )

    // Remember there will be a transformation between our API response and our UI data.
    // → The API might give different field names or nested objects,
    //   but our UI might need simplified data like "name" or "email".
    //
    // In this case, we transform API data to match our table data model.
    // See the getAllStudentsDTO() function below.
    return createResponseSuccess(getAllStudentsDTO(response.data))
  } catch (error) {
    // When something goes wrong, return an empty pagination response.
    // → Always return a predictable structure, never `null` or `undefined`.
    return createResponseError(error, createPagination<Student[]>({ data: [] }))
  }
}

export const getStudent = async (
  id: string | number
): Promise<ResponseBase<StudentResponseDTO | null>> => {
  try {
    const response = await api.get<StudentResponseDTO>(`${ApiRoutes.Student}/${id}`)
    return createResponseSuccess(response.data)
  } catch (error) {
    return createResponseError(error, null)
  }
}
