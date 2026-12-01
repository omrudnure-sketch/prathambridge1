import { createContext, useContext } from 'react'

export const CourseTransitionContext = createContext({
  openCourse: () => {},
})

export function useCourseTransition() {
  return useContext(CourseTransitionContext)
}
