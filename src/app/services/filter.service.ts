import { Injectable } from '@angular/core';
import { Filter } from '../models/filter.model';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private filters: Filter[] = [];

  setFilters(filters: Filter[]) {
    this.filters = filters;
  }

  getFilters(): Filter[] {
    return this.filters;
  }

  updateFilterValue(id: string, value: string) {
    const filter = this.filters.find(f => f.id === id);
    if (!filter) return;

    filter.selectedValue = value;

    // Clear children when parent changes
    this.clearChildren(id);

    // Update visibility of children
    this.updateChildVisibility(id, value);
  }

  private clearChildren(parentId: string) {
    this.filters.forEach(f => {
      if (f.dependsOn === parentId) {
        f.selectedValue = '';
        f.options = [];
        f.visible = false;
        f.disabled = true;
        this.clearChildren(f.id);
      }
    });
  }

  private updateChildVisibility(parentId: string, parentValue: string) {
    this.filters.forEach(f => {
      if (f.dependsOn === parentId) {
        f.visible = !!parentValue;
        f.disabled = !parentValue;
      }
    });
  }

  detectCircularDependencies(): boolean {
    const visited = new Set<string>();
    const recStack = new Set<string>();

    const dfs = (id: string): boolean => {
      if (!visited.has(id)) {
        visited.add(id);
        recStack.add(id);

        const children = this.filters.filter(f => f.dependsOn === id);
        for (const child of children) {
          if (!visited.has(child.id) && dfs(child.id)) return true;
          else if (recStack.has(child.id)) return true;
        }
      }
      recStack.delete(id);
      return false;
    };

    return this.filters.some(f => dfs(f.id));
  }
}