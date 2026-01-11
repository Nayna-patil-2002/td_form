import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TdFormComponent implements OnInit {
  @ViewChild ('signup') signup!:NgForm

  value!:string

  maxLengthFlag:boolean=false;

  mocArr=[
    {
      mode:'phone', id:1
    },
    {
      mode:'mobile', id:2
    },
  ]
  constructor() { }

  ngOnInit(): void {
   this.maxlengthpattern()
  }

  onSignUp(){
   console.log(this.signup.value)
   this.value=this.signup.value
  }

  maxlengthpattern(){
     setTimeout(() => {
      this.signup.controls['userName'].valueChanges
        .subscribe({
          next:res=>{
            console.log(res)
            if(res.length>12){
              this.maxLengthFlag=true
            }else{
              this.maxLengthFlag=false
            }
          }
        })
    }, 500);
  }



  

}
