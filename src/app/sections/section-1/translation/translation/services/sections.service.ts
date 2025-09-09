import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {ApiResponse} from "../../../models/ApiResponse";
import {AddSection} from "../Translation";

@Injectable({
  providedIn: 'root'
})
export class SectionsService {

  private baseUrl = 'http://localhost:8044/section';

  constructor(private http: HttpClient) {
  }

  addSection(section: AddSection): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(this.baseUrl, section);
  }

  deleteSection(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(this.baseUrl + '/' + id);
  }

}
