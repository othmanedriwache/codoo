import {Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'valueOfMultidimensionalObjectAsArray'})

export class valueOfMultidimensionalObjectAsArrayPipe implements PipeTransform {
  transform(row: any, value: string): string {

    let fieldValues = value.toString().split('.');
    let result = '';
    switch (fieldValues.length) {
      case 1: {
        result = row[fieldValues[0]];
        break;
      }
      case 2: {
        result = row[fieldValues[0]][fieldValues[1]];
        break;
      }
      case 3: {
        result = row[fieldValues[0]][fieldValues[1]][fieldValues[2]];
        break;
      }
      case 4: {
        result = row[fieldValues[0]][fieldValues[1]][fieldValues[2]][fieldValues[3]];
        break;
      }
      case 5: {
        result = row[fieldValues[0]][fieldValues[1]][fieldValues[2]][fieldValues[3]][fieldValues[4]];
        break;
      }
    }
    return result;
  }
}
