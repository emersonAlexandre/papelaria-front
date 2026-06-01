import { useState, useEffect, useCallback } from 'react'

/**
 * Generic hook for paginated API resources.
 * @param {Function} fetcher - async (params) => axios response
 * @param {Object}   defaultParams
 */
export function usePaginated(fetcher, defaultParams = {}) {
  const [data, setData]       = useState([])
  const [count, setCount]     = useState(0)
  const [page, setPage]       = useState(1)
  const [params, setParams]   = useState(defaultParams)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetcher({ page, ...params })
      setData(res.data.results)
      setCount(res.data.count)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [fetcher, page, params])

  useEffect(() => { fetch() }, [fetch])

  const refresh = useCallback(() => fetch(), [fetch])

  return {
    data, count, page, setPage,
    params, setParams,
    loading, error, refresh,
  }
}
