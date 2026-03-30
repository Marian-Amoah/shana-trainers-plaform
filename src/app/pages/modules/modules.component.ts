import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModuleService } from 'src/app/core/services/module.service';

@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.css']
})
export class ModulesComponent implements OnInit {
  modules: any[] = [];
  selectedModule: any;
  errorMessage = '';
  loading = false;
  students: any;
  user: any;

  moduleForm!: FormGroup;

  constructor(private fb: FormBuilder, private moduleService: ModuleService) { }

  ngOnInit() {
    this.loadModules();
    this.moduleForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  loadModules() {
  this.loading = true;
  this.moduleService.getAllModules().subscribe({
    next: (res) => {
      this.modules = res;
      console.log(this.modules)
      this.loading = false;
    },
    error: (err) => {
      console.error(err);
      this.errorMessage = 'Failed to load modules';
      this.loading = false;
    }
  });
}

  onSubmit() {
    console.log(this.moduleForm.value)
    if (this.moduleForm.invalid) {
      return;
    }

    this.modules.push(this.moduleForm.value);
    
    this.moduleForm.reset();
  }
}
