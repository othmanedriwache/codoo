import {AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';

// @ts-ignore
import material from '../../../../data/icons/data.json'
import {ClipboardService} from "ngx-clipboard";
import * as ace from "ace-builds";
import {MessageService} from 'primeng/api';

@Component({
  selector: 'code-viewer',
  styleUrls: ['./code-viewer.component.scss'],
  templateUrl: './code-viewer.component.html'
})
export class CodeViewerComponent implements OnInit, AfterViewInit {

  @Input()
  code: string = '';
  @Input()
  copy: boolean = true;
  @ViewChild("editor") private editor!: ElementRef<HTMLElement>;

  constructor(private clipboardService: ClipboardService, private messageService: MessageService) {
  }

  copySelectedIconCode(): void {
    this.clipboardService.copyFromContent(ace.edit(this.editor.nativeElement).getValue());
    this.messageService.add({severity: 'success', summary: 'success', detail: 'le code a été copié'})
  }

  ngAfterViewInit(): void {
    let lineHeightSize = 18;
    ace.config.set("fontSize", "14px");
    ace.config.set('basePath', 'https://unpkg.com/ace-builds@1.4.12/src-noconflict');
    const aceEditor = ace.edit(this.editor.nativeElement);
    aceEditor.session.setValue(this.code);
    aceEditor.setTheme('ace/theme/tomorrow_night');
    aceEditor.session.setMode('ace/mode/javascript');
    aceEditor.session.setUseWorker(false);
    this.editor.nativeElement.style.minHeight = lineHeightSize * aceEditor.session.getLength() + 4 + 'px';
  }

  ngOnInit(): void {
  }

  editorStyle() {
    return {
      'width': '100%',
      'height': '100%',
      'border': '2px solid #f8f9fa',
      'box-shadow': '0 0.5rem 1rem rgba(0, 0, 0, 0.15)'
    };
  }

}
