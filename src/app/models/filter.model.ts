export interface Filter {
    id: string;
    label: string;
    options: string[];
    selectedValue?: string;
    dependsOn?: string; 
    visible?: boolean;
    disabled?: boolean;
  }