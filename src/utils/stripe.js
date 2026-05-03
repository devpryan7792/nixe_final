import { loadStripe } from '@stripe/stripe-js'
import { insforge } from './insforge'

// Replace with your actual Stripe publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

export const initiateCheckout = async (activeVariant, user) => {
  if (!user) {
    alert('Please sign in to checkout')
    return
  }

  try {
    /*
    const response = await fetch('/api/checkout', {
      method: 'POST',
      body: JSON.stringify({ variantName: activeVariant.name, price: 180 })
    })
    const data = await response.json()
    if (error) throw error
    
    const stripe = await stripePromise
    await stripe.redirectToCheckout({ sessionId: data.sessionId })
    */
    
    // For this frontend implementation, we simulate the MCP redirect
    alert(`[Stripe MCP Simulation]\nRedirecting to secure checkout for:\nProduct: ${activeVariant.name}\nPrice: $180 USD\nUser: ${user.email}`)
    return true
  } catch (error) {
    console.error('Error initiating checkout:', error)
    alert("Failed to connect to the payment gateway.")
    return false
  }
}
