import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {TreeNode} from "primeng/api";
import {keyValue, Section} from "../Translation";

@Component({
  selector: 'translation-select-section',
  templateUrl: './select-section.component.html'
})
export class SelectSectionComponent implements OnInit {

  @Input() sections: TreeNode<Section[]>[] = [];

  displaySections = false;

  @Output() datatableData = new EventEmitter<keyValue[]>();

  @Output() selectedSection = new EventEmitter<TreeNode<Section>>();

  @Output() selectedSectionStructure = new EventEmitter<string>();

  constructor() {
  }

  ngOnInit(): void {
  }

  onNodeSelect(treeNode: { node: TreeNode<Section> }) {
    let table: keyValue[] = [];
    if (treeNode.node.children?.length == 0) {
      this.selectedSectionStructure.emit(this.getSectionFullName(treeNode.node, ''));
      this.displaySections = false;
      if (treeNode.node.data != undefined)
        new Map(Object.entries(treeNode.node.data ?? ['']))
          .forEach((value, key) => {
            table?.push(new keyValue(key, value))
          });
      this.datatableData.emit(table);
      this.selectedSection.emit(treeNode.node);
    }
  }

  getSectionFullName(node: TreeNode, result: string): string {
    let currentLabel = node.label + '.' + result;
    if (node.parent != null)
      return this.getSectionFullName(node.parent, currentLabel);
    return currentLabel;
  }

  showSections() {
    this.displaySections = true;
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
