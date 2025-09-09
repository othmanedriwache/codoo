import {TreeNode} from "primeng/api";

export class Data {
  rows?: TreeNode<Section[]>[];
}

export class Section {

  key?: string;

  label?: string;

  children ?: Section[];

  data ?: Map<string, string> = new Map<string, string>();
}


export class keyValue {
  key !: string;
  value !: string;

  constructor(key: string, value: string) {
    this.key = key;
    this.value = value;
  }
}


export class SignalPhrase {
  row ?: Phrase;
}

export class Phrase {

  id?: string;

  section?: string;

  name?: string;

  arabic?: string;

  french?: string;

  english?: string;
}

export class AddSection {

  name?: string;

  module?: string;
}
