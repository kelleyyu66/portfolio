import { useEffect } from 'react'

/*
 * The title of the page, which is the first thing a screen reader says when it
 * arrives and the name a reader sees in their tabs and their history. Every
 * route sets its own, so there is nothing to put back on the way out.
 */
export default function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
