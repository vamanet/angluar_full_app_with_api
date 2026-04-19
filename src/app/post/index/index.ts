import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Post } from '../post';
import { PostService } from '../post-service';

@Component({
  selector: 'app-index',
  imports: [CommonModule],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index implements OnInit {
  postService = inject(PostService);

  posts: Post[] = [];
  error: string | null = null;
  loading = true;

  ngOnInit(): void {
    console.log('IndexComponent ngOnInit - fetching posts...');
    this.postService.getPosts().subscribe({
      next: (data: Post[]) => {
        this.posts = data;
        this.loading = false;
        console.log('Posts loaded:', data);
        console.log(`Total posts: ${data.length}`);
      },
      error: (err: any) => {
        console.error('Error fetching posts:', err);
        this.error = `Failed to load posts: ${err.message || err.status}`;
        this.loading = false;
      }
    });
  }
}

