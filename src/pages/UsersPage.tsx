import { useState } from 'react';
import { Search, UserPlus, ChevronUp, ChevronDown } from 'lucide-react';
import styles from '@/pages/UsersPage.module.css';
import type { User } from '@/types';

const usersData: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active', joinDate: '2023-01-15', avatar: 'AJ' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'active', joinDate: '2023-02-20', avatar: 'BS' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'inactive', joinDate: '2023-03-11', avatar: 'CW' },
  { id: '4', name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'active', joinDate: '2023-04-05', avatar: 'DL' },
  { id: '5', name: 'Emma Wilson', email: 'emma@example.com', role: 'Viewer', status: 'pending', joinDate: '2023-05-18', avatar: 'EW' },
  { id: '6', name: 'Frank Brown', email: 'frank@example.com', role: 'Admin', status: 'active', joinDate: '2023-06-22', avatar: 'FB' },
  { id: '7', name: 'Grace Kim', email: 'grace@example.com', role: 'Editor', status: 'active', joinDate: '2023-07-08', avatar: 'GK' },
  { id: '8', name: 'Henry Davis', email: 'henry@example.com', role: 'Viewer', status: 'inactive', joinDate: '2023-08-14', avatar: 'HD' },
];

type SortField = 'name' | 'email' | 'role' | 'status' | 'joinDate';
type SortDir = 'asc' | 'desc';

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const filtered = usersData
    .filter((u) => {
      const q = search.toLowerCase();
      const matchSearch =
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || u.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.filters}>
          <div className={styles.searchBox}>
            <Search size={14} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filterGroup}>
            {(['all', 'active', 'inactive', 'pending'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={styles.filterBtn}
                data-active={statusFilter === s}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <button className={styles.addBtn}>
          <UserPlus size={14} />
          Add User
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {(['name', 'email', 'role', 'status', 'joinDate'] as SortField[]).map((field) => (
                <th key={field} onClick={() => handleSort(field)} className={styles.th}>
                  <span className={styles.thInner}>
                    {field === 'joinDate' ? 'Join Date' : field.charAt(0).toUpperCase() + field.slice(1)}
                    <span className={styles.sortIcon}>
                      {sortField === field ? (
                        sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                      ) : (
                        <ChevronUp size={12} style={{ opacity: 0.3 }} />
                      )}
                    </span>
                  </span>
                </th>
              ))}
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className={styles.row}>
                <td className={styles.td}>
                  <div className={styles.userCell}>
                    <div className={styles.avatar}>{user.avatar}</div>
                    <span>{user.name}</span>
                  </div>
                </td>
                <td className={styles.td}>
                  <span className={styles.email}>{user.email}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.role}>{user.role}</span>
                </td>
                <td className={styles.td}>
                  <span className={styles.status} data-status={user.status}>
                    {user.status}
                  </span>
                </td>
                <td className={styles.td}>
                  <span className={styles.date}>{user.joinDate}</span>
                </td>
                <td className={styles.td}>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn}>Edit</button>
                    <button className={styles.actionBtnDanger}>Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className={styles.empty}>No users found.</div>
        )}
      </div>

      <div className={styles.pagination}>
        <span className={styles.paginationInfo}>
          Showing {filtered.length} of {usersData.length} users
        </span>
        <div className={styles.paginationBtns}>
          <button className={styles.pageBtn} disabled>Prev</button>
          <button className={styles.pageBtn} data-active="true">1</button>
          <button className={styles.pageBtn}>2</button>
          <button className={styles.pageBtn}>Next</button>
        </div>
      </div>
    </div>
  );
}
