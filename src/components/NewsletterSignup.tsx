
import React from "react"

const NewsletterSignup = () => {
  return (
    <div className="newsletter-signup">
      <h2>Subscribe to our newsletter</h2>
      <p>Sign up to receive our latest news and updates.</p>

      <form
        action="https://piquartet.us9.list-manage.com/subscribe/post?u=311775ce1cce35be83c303aea&id=8c405e48de&f_id=00cd7ae1f0"
        method="post"
        target="_blank"
      >
        <label htmlFor="newsletter-email">Email address</label>
        <input
          type="email"
          id="newsletter-email"
          name="EMAIL"
          placeholder="Your email address"
          required
        />

        {/* Mailchimp spam protection */}
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: "-5000px" }}
        >
          <input
            type="text"
            name="b_311775ce1cce35be83c303aea_8c405e48de"
            tabIndex={-1}
            defaultValue=""
          />
        </div>

        <button type="submit">Subscribe</button>
      </form>
    </div>
  )
}

export default NewsletterSignup
