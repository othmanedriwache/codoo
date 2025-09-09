import {
  AfterContentChecked,
  AfterViewChecked,
  Component,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges
} from '@angular/core';
import {LearnStructure} from "./data/data";


@Component({
  selector: 'app-datatable-lazy',
  templateUrl: './angular-introduction.component.html',
})
export class AngularIntroductionComponent implements OnInit, OnChanges, OnDestroy, AfterContentChecked, AfterViewChecked {

  learStructure = LearnStructure;

  copy = true;

  constructor() {
  }

  ngOnInit(): void {
  }

  ngAfterContentChecked(): void {
  }

  ngAfterViewChecked(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  ngOnDestroy(): void {
  }

}
