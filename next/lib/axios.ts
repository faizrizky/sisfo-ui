'use server'

import { default as defaultAxios } from 'axios'

const axios = defaultAxios.create({
  baseURL: `${process.env.APP_URL_API}`,
  timeout: 10_000,
})

// Interceptors
// axios.interceptors.request.use(async (request) => {})

export { axios as api }
