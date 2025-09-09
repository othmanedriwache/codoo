import {Injectable} from "@angular/core";
import {TranslationService} from "@i18n/translation.service";

@Injectable({
  providedIn: 'root',
})
export class GraphService {

  constructor(private readonly translationService: TranslationService) {
  }

  getDataKeyValue(size: number, word: string, minValue: number, maxValue: number): any[] {
    let tempData: any[] = [];
    for (let i = 0; i < size; i++)
      tempData.push(
        {
          value: Math.floor((Math.random() * maxValue) + minValue),
          name: this.translationService.translateWithPrefix("GLOBAL", word) + " " + i
        }
      )
    return tempData;
  }

  getDataKeyValueWithTotalValue(size: number, word: string, total: number): any[] {
    let tempData: any[] = [];
    let num = 0;
    let rest = total;
    for (let i = 0; i < size; i++) {
      num = Math.floor((Math.random() * total));
      if (num > rest || i == size - 1) num = rest;
      tempData.push(
        {
          value: Math.floor((Math.random() * total)),
          name: this.translationService.translateWithPrefix("GLOBAL", word) + " " + i
        }
      )
    }


    return tempData;
  }

  getDataKey(size: number, word: string): any[] {
    let tempData: any[] = [];
    for (let i = 0; i < size; i++)
      tempData.push(this.translationService.translateWithPrefix("GLOBAL", word) + " " + i)
    return tempData;
  }

  getTreeData(numberOfItemsOfEachList: number[], list: string, item: string, minValue: number, maxValue: number): any[] {
    let tempData: any[] = [];
    for (let i = 0; i < numberOfItemsOfEachList.length; i++) {
      tempData.push({
        name: this.translationService.translateWithPrefix("GLOBAL", list) + " " + i,
        children: this.getDataKeyValue(numberOfItemsOfEachList[i], item, minValue, maxValue)
      })
    }
    return tempData
  }

}

