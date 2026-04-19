import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable, inject } from '@angular/core';
import { Post } from './post';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private apiUrl = "http://localhost:8000/api";

  http = inject(HttpClient);

  getPosts(): Observable<Post[]> {
    const url = `${this.apiUrl}/posts`;
    console.log(`Fetching posts from: ${url}`);
    return this.http.get<Post[]>(url);
  }

 }
