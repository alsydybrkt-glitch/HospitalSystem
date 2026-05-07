import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  MoreHorizontal, 
  Search, 
  Inbox, 
  Loader2,
  ChevronUp,
  ChevronDown,
  ArrowUpDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Button from './Button';

/**
 * Utility to merge tailwind classes safely
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Column<T> {
  header: string;
  key: string;
  accessor?: (row: T) => React.ReactNode;
  sortable?: boolean;
  className?: string;
  headerClassName?: string;
}

export interface EntityTableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: (row: T) => React.ReactNode;
  isLoading?: boolean;
  emptyMessage?: string;
  emptySubMessage?: string;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    totalItems?: number;
    itemsPerPage?: number;
  };
  searchable?: boolean;
  onSearch?: (query: string) => void;
  title?: string;
  onRowClick?: (row: T) => void;
}

export function EntityTable<T extends { id: string | number }>({
  data,
  columns,
  actions,
  isLoading = false,
  emptyMessage = "لا توجد بيانات متاحة",
  emptySubMessage = "لم يتم العثور على أي سجلات في هذا القسم حالياً.",
  pagination,
  searchable = false,
  onSearch,
  title,
  onRowClick
}: EntityTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (onSearch) onSearch(query);
  };

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="w-full space-y-4">
      {/* Table Header / Toolbar */}
      {(title || searchable) && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          {title && <h2 className="text-xl font-bold text-foreground">{title}</h2>}
          
          {searchable && (
            <div className="relative w-full sm:w-64 lg:w-80">
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-muted-foreground">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                placeholder="بحث..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pr-10 pl-4 py-2 bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
              />
            </div>
          )}
        </div>
      )}

      {/* Table Container */}
      <div className="relative bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "px-6 py-4 text-sm font-semibold text-muted-foreground transition-colors",
                      col.sortable && "cursor-pointer hover:text-primary",
                      col.headerClassName
                    )}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    <div className="flex items-center gap-2">
                      <span>{col.header}</span>
                      {col.sortable && (
                        <div className="flex flex-col">
                          {sortConfig?.key === col.key ? (
                            sortConfig.direction === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                          ) : (
                            <ArrowUpDown className="h-3 w-3 opacity-30" />
                          )}
                        </div>
                      )}
                    </div>
                  </th>
                ))}
                {actions && <th className="px-6 py-4 text-sm font-semibold text-muted-foreground text-center">الإجراءات</th>}
              </tr>
            </thead>
            
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <tr key="loading">
                    <td colSpan={columns.length + (actions ? 1 : 0)} className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <Loader2 className="h-10 w-10 text-primary animate-spin" />
                        <span className="text-muted-foreground font-medium">جاري تحميل البيانات...</span>
                      </div>
                    </td>
                  </tr>
                ) : data.length === 0 ? (
                  <motion.tr
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={columns.length + (actions ? 1 : 0)} className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center justify-center gap-4 max-w-md mx-auto">
                        <div className="p-4 bg-muted/50 rounded-full text-muted-foreground">
                          <Inbox className="h-12 w-12" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold text-foreground">{emptyMessage}</h3>
                          <p className="text-sm text-muted-foreground">{emptySubMessage}</p>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ) : (
                  data.map((row, idx) => (
                    <motion.tr
                      key={row.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => onRowClick?.(row)}
                      className={cn(
                        "group transition-all hover:bg-muted/20",
                        onRowClick && "cursor-pointer"
                      )}
                    >
                      {columns.map((col) => (
                        <td
                          key={`${row.id}-${col.key}`}
                          className={cn("px-6 py-4 text-sm text-card-foreground", col.className)}
                        >
                          {col.accessor ? col.accessor(row) : (row as any)[col.key]}
                        </td>
                      ))}
                      {actions && (
                        <td className="px-6 py-4 text-sm text-center">
                          <div className="flex items-center justify-center gap-2" onClick={(e) => e.stopPropagation()}>
                            {actions(row)}
                          </div>
                        </td>
                      )}
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination && data.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-border bg-muted/10">
            <div className="text-sm text-muted-foreground order-2 sm:order-1">
              إظهار <span className="font-semibold text-foreground">{data.length}</span> من أصل <span className="font-semibold text-foreground">{pagination.totalItems || '...'}</span> سجل
            </div>
            
            <div className="flex items-center gap-2 order-1 sm:order-2" dir="ltr">
              <Button
                variant="outline"
                size="sm"
                onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="h-9 w-9 p-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                  .filter(p => {
                    const current = pagination.currentPage;
                    return p === 1 || p === pagination.totalPages || (p >= current - 1 && p <= current + 1);
                  })
                  .map((page, index, array) => (
                    <React.Fragment key={page}>
                      {index > 0 && array[index - 1] !== page - 1 && (
                        <span className="text-muted-foreground px-1">...</span>
                      )}
                      <Button
                        variant={pagination.currentPage === page ? "primary" : "ghost"}
                        size="sm"
                        onClick={() => pagination.onPageChange(page)}
                        className={cn(
                          "h-9 w-9 p-0 font-medium",
                          pagination.currentPage === page && "shadow-sm"
                        )}
                      >
                        {page}
                      </Button>
                    </React.Fragment>
                  ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
                className="h-9 w-9 p-0"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EntityTable;
