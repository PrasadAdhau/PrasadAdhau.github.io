const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export function withBasePath(path: string) {
  if (!path.startsWith("/")) {
    return path
  }

  return `${basePath}${path}`
}

// Bump the version when the resume PDF changes so browsers fetch the latest file.
export const RESUME_URL = withBasePath("/PrasadAdhau_Resume.pdf?v=20261211")
