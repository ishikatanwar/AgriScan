// services/pesticideService.js
import { pesticideMap } from "../constants/pesticideMap.js"

export const getPesticide = (disease) => {
  return pesticideMap[disease] || null
}