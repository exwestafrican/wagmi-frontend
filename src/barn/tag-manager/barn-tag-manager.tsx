import { useLayoutEffect } from "react"

export const BARN_GTM_ID = "GTM-T8HDCRMD"
export const BARN_GTM_SCRIPT_SRC = `https://www.googletagmanager.com/gtm.js?id=${BARN_GTM_ID}`
export const BARN_GTM_NOSCRIPT_SRC = `https://www.googletagmanager.com/ns.html?id=${BARN_GTM_ID}`

const GTM_MARKER = "data-barn-gtm"

function removeBarnTagManager() {
	for (const node of document.querySelectorAll(`[${GTM_MARKER}]`)) {
		node.remove()
	}
}

function installBarnTagManager() {
	if (document.querySelector(`script[${GTM_MARKER}="script"]`)) {
		return
	}

	const gtmScript = document.createElement("script")
	gtmScript.async = true
	gtmScript.src = BARN_GTM_SCRIPT_SRC
	gtmScript.setAttribute(GTM_MARKER, "script")

	const dataLayerScript = document.createElement("script")
	dataLayerScript.setAttribute(GTM_MARKER, "datalayer")
	dataLayerScript.text = `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`

	document.head.appendChild(gtmScript)
	document.head.appendChild(dataLayerScript)

	const noscript = document.createElement("noscript")
	noscript.setAttribute(GTM_MARKER, "noscript")
	const iframe = document.createElement("iframe")
	iframe.src = BARN_GTM_NOSCRIPT_SRC
	iframe.height = "0"
	iframe.width = "0"
	iframe.style.display = "none"
	iframe.style.visibility = "hidden"
	noscript.appendChild(iframe)
	document.body.insertBefore(noscript, document.body.firstChild)
}

// Loads Tag Manager only while a Barn page is mounted, then removes it.
export function BarnTagManager() {
	useLayoutEffect(() => {
		installBarnTagManager()
		return () => {
			removeBarnTagManager()
		}
	}, [])

	return null
}
