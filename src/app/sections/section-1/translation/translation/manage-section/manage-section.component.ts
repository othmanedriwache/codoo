import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {TreeNode} from "primeng/api";
import {AddSection, Section} from "../Translation";

import {SectionsService} from "../services/sections.service";
import {ToasterService} from "../../../../../services/toaster.service";

@Component({
  selector: 'manage-section',
  templateUrl: './manage-section.component.html'
})
export class ManageSectionComponent implements OnInit {

  @Input() sections: TreeNode<Section[]>[] = [];

  @Input() selectedSection: TreeNode<Section> | undefined = undefined;

  displayManegeSection = false;

  displayManegeSectionKeyAddOrDelete: boolean = false;

  warning = false;

  manageSelectedNode ?: TreeNode<Section> = undefined;

  sectionKey !: string;

  @Output() refreshDatatable = new EventEmitter<string>();


  constructor(private sectionsService: SectionsService, private readonly toasterService: ToasterService) {
  }

  ngOnInit(): void {
  }

  addSectionWithoutParent() {
    this.manageSelectedNode = undefined;
    this.displayManegeSectionKeyAddOrDelete = true;
    this.warning = false;
  }

  addSection() {
    let section: AddSection;
    if (this.manageSelectedNode == undefined)
      section = {name: this.sectionKey}
    else
      section = {name: this.sectionKey, module: this.manageSelectedNode?.key}

    this.sectionsService.addSection(section).subscribe({
      next: (response) => {
        this.sectionKey = '';
        this.toasterService.successMessage('SECTION_ADD_SUCCESSFULLY');
        this.refreshData();
        this.manageSelectedNode = undefined;
        this.displayManegeSectionKeyAddOrDelete = false;
        this.displayManegeSection = false;
      },
      error: (response) => {
        (response.error.message != undefined) ? this.toasterService.errorMessageWithoutTranslation(response.error.message) : this.toasterService.errorMessage('SERVER_ERROR');
      }
    });
  }

  deleteSection() {
    if (this.manageSelectedNode == undefined || this.manageSelectedNode.key == undefined) {
      this.toasterService.errorMessage('PLEASE_SELECT_NODE_BEFORE_TRY_THIS_AGAIN')
      return;
    }
    this.sectionsService.deleteSection(this.manageSelectedNode?.key).subscribe({
      next: (response) => {
        this.toasterService.successMessage('SECTION_DELETED_SUCCESSFULLY')
        this.refreshData();
        this.manageSelectedNode = undefined;
        this.displayManegeSectionKeyAddOrDelete = false;
        this.displayManegeSection = false;
      },
      error: (response) => {
        (response.error.message != undefined) ? this.toasterService.errorMessageWithoutTranslation(response.error.message) : this.toasterService.errorMessage('SERVER_ERROR');
      }
    });
  }

  onNodeAddSelect(treeNode: { node: TreeNode }) {
    this.manageSelectedNode = treeNode.node;
    this.displayManegeSectionKeyAddOrDelete = true;

    if (this.manageSelectedNode.children?.length != 0
      || this.manageSelectedNode.data == undefined
      || Object.keys(this.manageSelectedNode.data).length === 0
      || this.manageSelectedNode.data == null) {
      this.warning = false;
      return;
    }
    this.warning = true;
  }

  refreshData() {
    if (this.manageSelectedNode?.key == this.selectedSection?.key)
      this.refreshDatatable.emit('REFRESH_ALL');
    else
      this.refreshDatatable.emit('REFRESH');
  }

  showManageSections() {
    this.displayManegeSection = true;
  }

  expandAll() {
    this.sections.forEach(node => {
      this.expandRecursive(node, true);
    });
  }

  collapseAll() {
    this.sections.forEach(node => {
      this.expandRecursive(node, false);
    });
  }

  private expandRecursive(node: TreeNode, isExpand: boolean) {
    node.expanded = isExpand;
    if (node.children) {
      node.children.forEach(childNode => {
        this.expandRecursive(childNode, isExpand);
      });
    }
  }
}
