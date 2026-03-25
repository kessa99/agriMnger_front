export interface Surface {
  id: string
  exploitation_id: string
  culture_id: string
  designation: string
  superficie: number
  unite: string
  localisation: string | null
  lat: number | null
  lng: number | null
  saison: string
  created_at: string
}

export interface SurfaceCreatePayload {
  culture_id: string
  designation: string
  superficie: number
  unite: string
  localisation?: string
  lat?: number
  lng?: number
  saison: string
}

export interface SurfaceUpdatePayload {
  designation?: string
  superficie?: number
  unite?: string
  localisation?: string
  lat?: number
  lng?: number
  saison?: string
}
