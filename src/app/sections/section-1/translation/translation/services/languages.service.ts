import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {ApiResponse} from "../../../models/ApiResponse";
import {Data} from "../Translation";


@Injectable({
  providedIn: 'root'
})
export class LanguagesService {

  private baseUrl = 'http://localhost:8044/translation';

  constructor(private http: HttpClient) {
  }

  getTranslationFile(lang: string): Observable<ApiResponse<Data>> {
    return this.http.get<ApiResponse<Data>>(this.baseUrl + '/' + lang);
  }

  exportLanguageFile(lang: string): Observable<any> {
    // @ts-ignore
    return this.http.get<any>(this.baseUrl + '/export/' + lang, {responseType: 'blob'});
  }
}
