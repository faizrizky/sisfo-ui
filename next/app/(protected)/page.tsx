import { redirect, RedirectType } from 'next/navigation'
import { Routes } from '@/config'

export default function Home() {
  return redirect(Routes.Homepage, RedirectType.replace)
}
