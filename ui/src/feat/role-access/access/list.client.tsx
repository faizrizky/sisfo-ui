'use client'

import type { Pagination } from '~/types'
import type { RoleResponse, UserAccessResponse } from '~/feat/role-access/dto'
import type { CellContext } from '@tanstack/react-table'
import { useState } from 'react'
import { Roles } from '~/enums'
import { TableView } from '~/components/table'

// const AccessAction: React.FC<{
//   row: CellContext<UserAccessResponse, unknown>['row']
//   table: CellContext<UserAccessResponse, unknown>['table']
//   ssoId: string
//   canManage: boolean
//   isSuper: string
// }> = ({ row, canManage, ssoId, isSuper }) => {
//   const [open, onOpenChange] = useState(false)
//   const { ssoId: listSSOID, role } = row.original

//   // NOTE:
//   // 1. Superadmin account couldn't edit except their own superadmin accounts
//   // 2. Superadmin account couldn't delete their self
//   const canEdit = isSuper || listSSOID === ssoId || role !== Roles.Superadmin
//   const canDelete = isSuper ? listSSOID !== ssoId : listSSOID !== ssoId && role !== Roles.Superadmin

//   return (
//     <ButtonGroup>
//       <ButtonLink size='icon' variant='outline' href={`${Routes.AccessDetail}/${listSSOID}`}>
//         <Eye className='size-5' />
//       </ButtonLink>
//       {canManage && (
//         <>
//           {canEdit && (
//             <ButtonLink size='icon' variant='outline' href={`${Routes.AccessEdit}/${listSSOID}`}>
//               <Settings className='size-5' />
//             </ButtonLink>
//           )}
//           {canDelete && (
//             <Modal
//               root={{ open, onOpenChange }}
//               title={{ children: 'HAPUS DATA?' }}
//               description={{
//                 children: 'Anda akan menghapus data ini secara permanen',
//               }}
//               cancel={{ children: 'Batal' }}
//               submit={{
//                 children: 'Hapus',
//                 onClick: async () => {
//                   const { error } = await deleteAccess(row.original.ssoId)

//                   if (error) {
//                     return toast.error(error.message)
//                   }

//                   toast.success(`Data berhasil dihapus`)
//                   onOpenChange(false)
//                 },
//               }}
//             >
//               <Button size='icon' variant='outline'>
//                 <Trash className='size-5' />
//               </Button>
//             </Modal>
//           )}
//         </>
//       )}
//     </ButtonGroup>
//   )
// }

interface AccessProps extends Pagination<UserAccessResponse[]> {
  roles: RoleResponse[]
  canManage: boolean
  ssoId: string
  roleName: string
}

export default function AccessClient({
  data: users,
  roles,
  canManage,
  ssoId,
  roleName,
  ...pagination
}: AccessProps) {
  return (
    <TableView
      data={users}
      columns={[
        {
          accessorKey: 'fullname',
          header: () => 'Nama Lengkap',
          size: 375,
        },
        {
          accessorKey: 'username',
          header: () => 'Nama Pengguna',
          size: 375,
        },
        {
          accessorKey: 'email',
          header: () => 'Email',
          cell: ({ row }) => row.original.email ?? '-',
          size: 375,
        },
        {
          accessorKey: 'role',
          header: () => 'Peran',
          size: 375,
        },
        {
          accessorKey: 'action',
          header: () => 'Aksi',
          size: 150,
          // cell: ({ row, table }) => (
          //   <ButtonGroup>
          //     <ButtonLink
          //       size='icon'
          //       variant='outline'
          //       href={`${Routes.AccessDetail}/${listSSOID}`}
          //     >
          //       <Eye className='size-5' />
          //     </ButtonLink>
          //     {canManage && (
          //       <>
          //         {canEdit && (
          //           <ButtonLink
          //             size='icon'
          //             variant='outline'
          //             href={`${Routes.AccessEdit}/${listSSOID}`}
          //           >
          //             <Settings className='size-5' />
          //           </ButtonLink>
          //         )}
          //         {canDelete && (
          //           <Modal
          //             root={{ open, onOpenChange }}
          //             title={{ children: 'HAPUS DATA?' }}
          //             description={{
          //               children: 'Anda akan menghapus data ini secara permanen',
          //             }}
          //             cancel={{ children: 'Batal' }}
          //             submit={{
          //               children: 'Hapus',
          //               onClick: async () => {
          //                 const { error } = await deleteAccess(row.original.ssoId)

          //                 if (error) {
          //                   return toast.error(error.message)
          //                 }

          //                 toast.success(`Data berhasil dihapus`)
          //                 onOpenChange(false)
          //               },
          //             }}
          //           >
          //             <Button size='icon' variant='outline'>
          //               <Trash className='size-5' />
          //             </Button>
          //           </Modal>
          //         )}
          //       </>
          //     )}
          //   </ButtonGroup>
          // ),
        },
      ]}
      pagination={{ searchParams: pagination }}
      search={{ placeholder: 'Cari Nama' }}
      // insertBefore={
      //   canManage && (
      //     <ButtonLink href={Routes.AccessCreate}>
      //       <Plus />
      //       Tambah
      //     </ButtonLink>
      //   )
      // }
      filter={{
        groups: [
          {
            combobox: { commandInput: { placeholder: 'Cari Peran...' } },
            placeholder: {
              select: 'Pilih Peran',
            },
            key: 'roles.name',
            title: 'Peran',
            items: roles.map(({ name }) => ({
              value: name,
              label: name,
            })),
          },
        ],
      }}
      options={{
        state: {
          // canManage,
        },
      }}
    />
  )
}
