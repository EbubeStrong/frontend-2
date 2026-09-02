import { http, HttpResponse } from 'msw'

import type { User } from '../../src/types/auth'
import type {
  LocationCreateApiResponse,
  RequestSearchHomepageResponse,
  UploadGalleryApiResponse,
} from '../../src/types/home'
import type {
  POIApiResponse,
  ReverseGeocodeApiResponse,
  RoutingApiResponse,
  SearchMapsApiResponse,
} from '../../src/types/maps'
import type {
  RequestUpdateProfileVendorResponse,
  RequestUploadProfilePhotoResponse,
} from '../../src/types/profile'

const mockUser: User = {
  id: '1',
  email: 'test@example.com',
  password: 'hashed-password',
  email_verified: true,
  status: 'active',
  failed_logins: 0,
  last_login_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  deleted_at: null,
}

const okResponse = (data: unknown) =>
  HttpResponse.json({
    message: 'Request successful',
    statusCode: 200,
    data,
  })

const homepageData: RequestSearchHomepageResponse['data'] = {}

const locationCreateResponse: LocationCreateApiResponse = {
  message: 'Location created',
  response: {
    status: 'success',
    code: 200,
    reason: 'OK',
    message: 'Location created',
    data: {
      id: '1',
      name: 'Test Location',
      region: 'Test Region',
      description: 'Test description',
      country: 'Nigeria',
      state: 'Lagos',
    },
    timestamp: new Date().toISOString(),
    requestId: 'mock-request-id',
  },
}

const uploadGalleryResponse: UploadGalleryApiResponse = {
  message: 'Gallery uploaded',
  response: {
    status: 'success',
    code: 200,
    reason: 'OK',
    message: 'Gallery uploaded',
    data: {
      id: '1',
      gallery_id: 'gallery-1',
      name: 'Test Gallery',
      region: 'Test Region',
      description: 'Test description',
      country: 'Nigeria',
      state: 'Lagos',
      gallery: {
        id: 'image-1',
        caption: 'Test caption',
        image_url: 'https://example.com/gallery.jpg',
        image_url_local: 'https://example.com/gallery.jpg',
      },
    },
    timestamp: new Date().toISOString(),
    requestId: 'mock-request-id',
  },
}

const uploadProfilePhotoResponse: RequestUploadProfilePhotoResponse = {
  message: 'Profile photo uploaded',
  response: {
    status: 'success',
    code: 200,
    reason: 'OK',
    message: 'Profile photo uploaded',
    data: {
      id: '1',
      userId: '1',
      profile: {
        id: 'image-1',
        caption: 'Profile photo',
        image_url: 'https://example.com/profile.jpg',
        image_url_local: 'https://example.com/profile.jpg',
      },
    },
    timestamp: new Date().toISOString(),
    requestId: 'mock-request-id',
  },
}

const updateProfileVendorResponse: RequestUpdateProfileVendorResponse = {
  message: 'Profile updated',
  response: {
    status: 'success',
    code: 200,
    reason: 'OK',
    message: 'Profile updated',
    data: {
      UpdatedVendor: {
        id: '1',
        email: 'test@example.com',
      },
    },
    timestamp: new Date().toISOString(),
    requestId: 'mock-request-id',
  },
}

const mapsPayload = <T>(data: T) => ({
  message: 'Request successful',
  response: {
    status: true,
    code: 200,
    reason: 'OK',
    message: 'Request successful',
    data,
    timestamp: new Date().toISOString(),
    requestId: 'mock-request-id',
  },
})

const searchMapsResponse: SearchMapsApiResponse = mapsPayload([
  {
    lat: 6.5244,
    lon: 3.3792,
    displayName: 'Lagos, Nigeria',
    boundingBox: [6.3937, 3.2496, 6.6273, 3.6422],
    placeType: 'city',
  },
])

const reverseGeocodeResponse: ReverseGeocodeApiResponse = mapsPayload({
  lat: 6.5244,
  lon: 3.3792,
  displayName: 'Lagos, Nigeria',
  boundingBox: [6.3937, 3.2496, 6.6273, 3.6422],
  placeType: 'city',
})

const poiResponse: POIApiResponse = mapsPayload([])

const routingResponse: RoutingApiResponse = mapsPayload({
  distanceKm: 10.5,
  durationMinutes: 25,
  geometry: {
    coordinates: [
      [3.3792, 6.5244],
      [3.4035, 6.5017],
    ],
    type: 'LineString',
  },
  steps: [
    {
      instruction: 'Head north on Lagos',
      distanceM: 1000,
      durationSec: 120,
      maneuver: 'depart',
    },
  ],
})

export const handlers = [
  // Auth endpoints
  http.post('/api/v1/auth/request-signup', () =>
    okResponse(mockUser.email)
  ),
  http.get('/api/v1/auth/verify-signup', () => okResponse(mockUser)),
  http.post('/api/v1/auth/complete-signup', () => okResponse(mockUser)),
  http.post('/api/v1/auth/request-login', () =>
    okResponse({ User: mockUser })
  ),
  http.get('/api/v1/auth/verify-login', () => okResponse(mockUser)),
  http.post('/api/v1/auth/login', () =>
    okResponse({ User: mockUser, token: 'mock-token' })
  ),
  http.post('/api/v1/auth/forgot-password', () => okResponse(null)),
  http.post('/api/v1/auth/reset-password', () => okResponse(null)),
  http.post('/api/v1/auth/logout', () =>
    HttpResponse.json({ message: 'Logged out', statusCode: 200, data: null })
  ),

  // Homepage endpoints
  http.post('/api/v1/location/create', () =>
    HttpResponse.json(locationCreateResponse)
  ),
  http.get('/api/v1/page/search', () =>
    okResponse(homepageData)
  ),
  http.post('/api/v1/page/create-upload', () =>
    HttpResponse.json(uploadGalleryResponse)
  ),

  // Profile endpoints
  http.post('/api/v1/auth/upload', () =>
    HttpResponse.json(uploadProfilePhotoResponse)
  ),
  http.post('/api/v1/auth/profile-vendor', () =>
    HttpResponse.json(updateProfileVendorResponse)
  ),

  // Map endpoints
  http.get('/api/v1/maps/search', () =>
    HttpResponse.json(searchMapsResponse)
  ),
  http.get('/api/v1/maps/reverse', () =>
    HttpResponse.json(reverseGeocodeResponse)
  ),
  http.get('/api/v1/maps/poi', () => HttpResponse.json(poiResponse)),
  http.post('/api/v1/maps/route', () =>
    HttpResponse.json(routingResponse)
  ),
]
