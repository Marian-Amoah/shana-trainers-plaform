import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.css']
})
export class ModulesComponent implements OnInit {
  moduleForm!: FormGroup;
  
  modules: any = [
    // { name: 'Introduction to LifeSkills', description: 'Basic orientation and goal setting.' },
    // { name: 'Time Management', description: 'Learn how to schedule effectively.' }
  ];

    // modules: any = [];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.moduleForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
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
