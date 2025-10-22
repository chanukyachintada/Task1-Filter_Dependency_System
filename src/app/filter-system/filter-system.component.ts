import { Component, OnInit } from '@angular/core';
import { FilterService } from '../services/filter.service';
import { Filter } from '../models/filter.model';
@Component({
  selector: 'app-filter-system',
  templateUrl: './filter-system.component.html',
  styleUrls: ['./filter-system.component.css']
})
export class FilterSystemComponent implements OnInit {
  filters: Filter[] = [];

  constructor(private filterService: FilterService) {}

  ngOnInit() {
    this.filters = [
      { id: 'country', label: 'Country', options: ['USA', 'India'], visible: true, disabled: false },
      { id: 'state', label: 'State', options: [], dependsOn: 'country', visible: false, disabled: true },
      { id: 'city', label: 'City', options: [], dependsOn: 'state', visible: false, disabled: true }
    ];
    this.filterService.setFilters(this.filters);
  }

  onChange(filter: Filter, value: any) {
    this.filterService.updateFilterValue(filter.id, value);
    // dynamically load next options
    this.updateDynamicOptions(filter.id, value);
  }

  updateDynamicOptions(parentId: string, value: string) {
    // Handle Country → State dependency
    if (parentId === 'country') {
      const stateFilter = this.filters.find(f => f.id === 'state');
      const cityFilter = this.filters.find(f => f.id === 'city');
  
      if (stateFilter) {
        if (value === 'USA') {
          stateFilter.options = ['California', 'Texas'];
        } else if (value === 'India') {
          stateFilter.options = ['Karnataka', 'Maharashtra'];
        } else {
          stateFilter.options = [];
        }
        // Clear previous selections
        stateFilter.selectedValue = '';
        stateFilter.disabled = stateFilter.options.length === 0;
        stateFilter.visible = stateFilter.options.length > 0;
      }
  
      // Clear city filter whenever country changes
      if (cityFilter) {
        cityFilter.options = [];
        cityFilter.selectedValue = '';
        cityFilter.disabled = true;
        cityFilter.visible = false;
      }
    }
  
    // Handle State → City dependency
    else if (parentId === 'state') {
      const cityFilter = this.filters.find(f => f.id === 'city');
      if (cityFilter) {
        if (value === 'California') {
          cityFilter.options = ['Los Angeles', 'San Francisco'];
        } else if (value === 'Texas') {
          cityFilter.options = ['Houston', 'Dallas'];
        } else if (value === 'Karnataka') {
          cityFilter.options = ['Bangalore', 'Mysore'];
        } else if (value === 'Maharashtra') {
          cityFilter.options = ['Mumbai', 'Pune'];
        } else {
          cityFilter.options = [];
        }
  
        cityFilter.selectedValue = '';
        cityFilter.disabled = cityFilter.options.length === 0;
        cityFilter.visible = cityFilter.options.length > 0;
      }
    }
  }
}


