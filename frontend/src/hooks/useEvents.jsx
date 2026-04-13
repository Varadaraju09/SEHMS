import { useState, useEffect, useCallback, useRef } from 'react';
import { eventsAPI } from '../utils/api';

const DEFAULT_FILTERS = {
  search: '',
  event_type: 'all',
  sort: 'start_date',
  upcoming: false,
  college_id: '',
};

export const useEvents = (initialFilters = {}) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 12, totalPages: 1 });
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, ...initialFilters });
  const abortRef = useRef(null);

  const fetchEvents = useCallback(async (page = 1, overrideFilters) => {
    // Cancel in-flight request
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);

    const activeFilters = overrideFilters || filters;
    const params = {
      page,
      limit: pagination.limit,
      ...activeFilters,
    };

    // Clean up "all" values
    if (params.event_type === 'all') delete params.event_type;
    if (!params.search) delete params.search;
    if (!params.college_id) delete params.college_id;
    if (params.upcoming === false) delete params.upcoming;
    else params.upcoming = 'true';

    try {
      const { data } = await eventsAPI.getAll(params);
      setEvents(data.events || []);
      setPagination(data.pagination || { total: 0, page: 1, limit: 12, totalPages: 1 });
    } catch (err) {
      if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
        setError(err.response?.data?.message || 'Failed to fetch events');
        setEvents([]);
      }
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.limit]);

  useEffect(() => {
    fetchEvents(1);
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, ...initialFilters });
  }, [initialFilters]);

  const goToPage = useCallback((page) => {
    fetchEvents(page);
  }, [fetchEvents]);

  return {
    events,
    loading,
    error,
    filters,
    pagination,
    updateFilter,
    resetFilters,
    goToPage,
    refetch: () => fetchEvents(pagination.page),
  };
};

export default useEvents;
