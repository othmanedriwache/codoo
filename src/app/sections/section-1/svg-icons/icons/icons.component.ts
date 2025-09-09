import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';

// @ts-ignore
import material from '../../../../data/icons/data.json'
import {Subject} from "rxjs";
import {ClipboardService} from "ngx-clipboard";
import * as ace from "ace-builds";

@Component({
  selector: 'app-parameter-icons',
  templateUrl: './icons.component.html',
})
export class IconsComponent implements OnInit, AfterViewInit {

  allIcons: Icon[] = material;
  displayIcons: Icon[] = [];
  selectedIcon!: Icon;
  iconSizes = [4, 5, 6, 8, 10, 12, 16];
  MaxDisplay = [10, 20, 50, 100];
  selectedIconCode: string = '';
  buttonCopyCollors = '';
  iconSize: number = 12;
  maxDisplayIcons: number = 20;
  searchValue: string = '';
  display: boolean = false;
  @ViewChild("editor") private editor!: ElementRef<HTMLElement>;
  private _unsubscribeAll: Subject<any> = new Subject();

  /**
   * Constructor
   */
  constructor(private clipboardService: ClipboardService) {
  }

  /**
   * On init
   */
  ngOnInit(): void {
    this.displayIcons = this.allIcons.slice(0, this.maxDisplayIcons);
  }

  /**
   * On destroy
   */
  ngOnDestroy(): void {
    // Unsubscribe from all subscriptions
    // @ts-ignore
    this._unsubscribeAll.next();
    this._unsubscribeAll.complete();
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  filterIcons(event: any): void {
    this.searchValue = event.target.value;
    this.updateDisplayIcons(this.maxDisplayIcons);
  }

  updateDisplayIcons(value: number): void {
    this.maxDisplayIcons = value;
    this.displayIcons = this.allIcons.filter(icon => icon.name.toLowerCase().includes(this.searchValue)).slice(0, this.maxDisplayIcons);
  }

  selectIcon(icon: Icon): void {
    this.selectedIcon = icon;
    this.updateSelectedIconCode();
    this.buttonCopyCollors = '';
  }

  onIconSizeChange(): void {
    if (this.selectedIcon) {
      this.updateSelectedIconCode();
    }
  }

  showDialog() {
    this.display = true;
  }

  updateSelectedIconCode(): void {
    this.selectedIconCode = '<mat-icon ngClass="icon-size-' + this.iconSize + '" inlineSVG ="./assets' + this.selectedIcon.path + '"></mat-icon> ';

    const aceEditor = ace.edit(this.editor.nativeElement);
    aceEditor.session.setValue(this.selectedIconCode);
  }

  copySelectedIconCode(): void {
    this.clipboardService.copyFromContent(ace.edit(this.editor.nativeElement).getValue());
    this.buttonCopyCollors = 'bg-green-400';
  }

  ngAfterViewInit(): void {
    ace.config.set("fontSize", "14px");
    ace.config.set('basePath', 'https://unpkg.com/ace-builds@1.4.12/src-noconflict');
    const aceEditor = ace.edit(this.editor.nativeElement);
    aceEditor.session.setValue("");
    aceEditor.setTheme('ace/theme/tomorrow_night');
    aceEditor.session.setMode('ace/mode/javascript');
    aceEditor.session.setUseWorker(false);
  }
}

export interface Icon {
  name: string;
  path: string;
}
