import { useCallback, useEffect, useState } from 'react'
import { api } from '@/lib/api'

export type Profile = {
  id: string
  email: string
  name?: string
  avatarUrl?: string
  preferences?: any
  biometricEnabled?: boolean
}

export const useProfile = (id?: string) => {
  const [data, setData] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProfile = useCallback(async () => {
    if (!id) return
    try {
      setError(null)
      const res = await api.get(`/api/users/${id}/profile`)
      setData(res.data)
    } catch (e: any) {
      setError(e?.message || 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  return { data, loading, error, refetch: fetchProfile }
}
