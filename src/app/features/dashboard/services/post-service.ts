import { apiClient } from '@/app/api'
import type { Post } from '@/app/shared/types/global'

// Example usage of the apiClient to create a PostService
export const PostService = {
  // We specify that this returns a Promise of Post array
  getAllPosts: (): Promise<Post[]> => {
    return apiClient.get('/posts')
  },

  getPostById: (id: number): Promise<Post> => {
    return apiClient.get(`/posts/${id}`)
  },

  // Partial<Post> allows us to send only the fields we want to update
  createPost: (data: Omit<Post, 'id'>): Promise<Post> => {
    return apiClient.post('/posts', data, { headers: {} })
  },
}
