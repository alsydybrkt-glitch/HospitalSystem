import React from "react";
import { 
  Search, 
  X, 
  Filter, 
  Download, 
  ChevronDown, 
  SortAsc, 
  FileText, 
  Table as TableIcon,
  FileSpreadsheet,
  FileJson
} from "lucide-react";
import { Button } from "../../app/components/ui/button";
import { Input } from "../../app/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../app/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../app/components/ui/select";
import { cn } from "../../app/components/ui/utils";

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterConfig {
  label: string;
  key: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

export interface ExportAction {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  format?: 'pdf' | 'csv' | 'excel' | 'json';
}

export interface DataToolbarProps {
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
  filters?: FilterConfig[];
  sort?: {
    options: FilterOption[];
    value: string;
    onChange: (value: string) => void;
    label?: string;
  };
  exportActions?: ExportAction[];
  children?: React.ReactNode;
  className?: string;
}

export function DataToolbar({
  search,
  filters,
  sort,
  exportActions,
  children,
  className
}: DataToolbarProps) {
  const hasExport = exportActions && exportActions.length > 0;

  return (
    <div className={cn("flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-1", className)}>
      <div className="flex flex-1 flex-col md:flex-row items-stretch md:items-center gap-2 w-full md:w-auto">
        {/* Search Input */}
        {search && (
          <div className="relative w-full md:w-72 lg:w-80 group">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              placeholder={search.placeholder || "بحث..."}
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              className="pr-9 pl-9 h-10 bg-card border-border/60 hover:border-border focus-visible:ring-primary/20 transition-all rounded-xl"
            />
            {search.value && (
              <button
                onClick={() => search.onChange("")}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {filters?.map((filter) => (
            <div key={filter.key} className="min-w-[120px]">
              <Select value={filter.value} onValueChange={filter.onChange}>
                <SelectTrigger className="h-10 bg-card border-border/60 rounded-xl hover:bg-accent/50 transition-colors">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Filter className="h-3.5 w-3.5" />
                    <SelectValue placeholder={filter.label} />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border/60 shadow-xl">
                  <SelectItem value="all" className="rounded-lg">كل {filter.label}</SelectItem>
                  {filter.options.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value} className="rounded-lg">
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
          {children}
        </div>
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
        {/* Sorting Dropdown */}
        {sort && (
          <div className="min-w-[140px]">
            <Select value={sort.value} onValueChange={sort.onChange}>
              <SelectTrigger className="h-10 bg-card border-border/60 rounded-xl hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-2">
                  <SortAsc className="h-3.5 w-3.5 text-muted-foreground" />
                  <SelectValue placeholder={sort.label || "ترتيب حسب"} />
                </div>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-border/60 shadow-xl">
                {sort.options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value} className="rounded-lg">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Export Dropdown */}
        {hasExport && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-10 gap-2 border-border/60 hover:border-primary/50 hover:text-primary transition-all rounded-xl px-4">
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">تصدير</span>
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl border-border/60 shadow-xl p-1">
              <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground px-2 py-1.5">اختر صيغة الملف</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/40" />
              {exportActions.map((action, i) => {
                const getIcon = () => {
                  if (action.icon) return action.icon;
                  switch(action.format) {
                    case 'pdf': return <FileText className="h-4 w-4 text-red-500" />;
                    case 'csv': return <FileSpreadsheet className="h-4 w-4 text-green-600" />;
                    case 'excel': return <TableIcon className="h-4 w-4 text-emerald-600" />;
                    case 'json': return <FileJson className="h-4 w-4 text-primary" />;
                    default: return <Download className="h-4 w-4 text-muted-foreground" />;
                  }
                };
                
                return (
                  <DropdownMenuItem 
                    key={i} 
                    onClick={action.onClick}
                    className="flex items-center gap-3 rounded-lg cursor-pointer py-2"
                  >
                    {getIcon()}
                    <span>{action.label}</span>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}

export default DataToolbar;
