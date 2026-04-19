import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';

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

  posts = signal<Post[]>([]);
  error = signal<string | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    console.log('IndexComponent ngOnInit - fetching posts...');
    this.postService.getPosts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data: Post[]) => {
          this.posts.set(data);
          console.log('Posts loaded:', data);
          console.log(`Total posts: ${data.length}`);
        },
        error: (err: unknown) => {
          console.error('Error fetching posts:', err);
          const errorMessage = err instanceof Error
            ? err.message
            : 'Unable to fetch posts from API';

          this.error.set(`Failed to load posts: ${errorMessage}`);
        }
      });
  }
}

