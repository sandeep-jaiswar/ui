import { defineSetupReact } from "@histoire/plugin-react"
import "@/styles/global.css"
import "@/histoire.css"
import React from "react"
import { CoreProvider } from "@/core"

export const setupReact = defineSetupReact(({ addWrapper }) => {
  addWrapper(({ children }) => <CoreProvider config={{ theme: { mode: "light" } }}>{children}</CoreProvider>)
})

