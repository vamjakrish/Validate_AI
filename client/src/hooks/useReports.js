import { useState, useEffect, useCallback } from 'react'
import api from '../services/api'

export function useReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchReports = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/reports')
      setReports(res.data.reports || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load reports')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchReports() }, [fetchReports])

  const deleteReport = async (id) => {
    await api.delete(`/reports/${id}`)
    setReports(prev => prev.filter(r => r._id !== id))
  }

  return { reports, loading, error, refetch: fetchReports, deleteReport }
}
