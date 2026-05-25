import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/app/api', () => ({
  apiClient: { get: vi.fn(), post: vi.fn() },
}))

import { apiClient } from '@/app/api'
import { PostService } from '../post-service'

describe('PostService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getAllPosts should call GET /posts', async () => {
    const mockPosts = [{ id: 1, userId: 1, title: 'Test', body: 'Body' }]
    vi.mocked(apiClient.get).mockResolvedValue(mockPosts)
    const result = await PostService.getAllPosts()
    expect(apiClient.get).toHaveBeenCalledWith('/posts')
    expect(result).toEqual(mockPosts)
  })

  it('getPostById should call GET /posts/:id', async () => {
    const mockPost = { id: 1, userId: 1, title: 'Test', body: 'Body' }
    vi.mocked(apiClient.get).mockResolvedValue(mockPost)
    const result = await PostService.getPostById(1)
    expect(apiClient.get).toHaveBeenCalledWith('/posts/1')
    expect(result).toEqual(mockPost)
  })

  it('createPost should call POST /posts with data', async () => {
    const newPost = { userId: 1, title: 'New Post', body: 'New Body' }
    const created = { id: 2, ...newPost }
    vi.mocked(apiClient.post).mockResolvedValue(created)
    const result = await PostService.createPost(newPost)
    expect(apiClient.post).toHaveBeenCalledWith('/posts', newPost, {
      headers: {},
    })
    expect(result).toEqual(created)
  })
})
