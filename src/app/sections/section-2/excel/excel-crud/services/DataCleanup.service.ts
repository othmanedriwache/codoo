import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {ApiResponse} from "../../../../section-1/models/ApiResponse";
import {DatabaseStructure} from "../model/DatabaseStructure";
import {ColumnValidation} from "../model/ColumnValidation";
import {ExcelTable} from "../model/ExcelTable";
import {TableValidation} from "../model/TableValidation";
import {OriginExcelTable} from "../model/OriginExcelTable";

@Injectable({
  providedIn: 'root'
})
export class DataCleanupService {

  private baseUrl = 'http://localhost:8088/data_cleanup';

  constructor(private http: HttpClient) {
  }

  cleanUpFiledAndDocuments(): Observable<ApiResponse<string>> {
    return this.http.get< ApiResponse<string> >(this.baseUrl);
  }

}
