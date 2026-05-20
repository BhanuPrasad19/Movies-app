import {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'
import {HiOutlineSearch} from 'react-icons/hi'
import {MdClose} from 'react-icons/md'
import {GiHamburgerMenu} from 'react-icons/gi'
import {FaUserCircle} from 'react-icons/fa'

const Header = ({location, history}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchInput, setSearchInput] = useState('')

  const isSearchPage = location.pathname === '/search'

  const handleSearchSubmit = () => {
    if (searchInput.trim()) {
      history.push(`/search?query=${searchInput.trim()}`)
    }
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter') handleSearchSubmit()
  }

  const getActiveClass = path =>
    location.pathname === path ? 'active-link' : ''

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <>
      <header className="header-container">
        <Link to="/">
          <span style={{color: '#D81F26', fontSize: '28px', fontWeight: '900', letterSpacing: '-1px', fontFamily: 'serif'}}>
  MOVIES
</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="header-nav">
          <li>
            <Link to="/" className={`header-nav-link ${getActiveClass('/')}`}>
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/popular"
              className={`header-nav-link ${getActiveClass('/popular')}`}
            >
              Popular
            </Link>
          </li>
        </ul>

        {/* Desktop Right */}
        <div className="header-right">
          {isSearchPage ? (
            <div className="header-search-container">
              <input
                type="text"
                className="header-search-input"
                placeholder="Search movies..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                type="button"
                className="header-search-btn"
                data-testid="searchButton"
                onClick={handleSearchSubmit}
                aria-label="Search"
              >
                <HiOutlineSearch />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="header-search-btn"
              data-testid="searchButton"
              onClick={() => history.push('/search')}
              aria-label="Search"
            >
              <HiOutlineSearch />
            </button>
          )}

          <button
            type="button"
            className="header-profile-btn"
            onClick={() => history.push('/account')}
          >
            <FaUserCircle size={36} color="#ffffff" />
          </button>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <GiHamburgerMenu size={24} color="#fff" />
        </button>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button
          type="button"
          className="mobile-menu-close"
          onClick={closeMobileMenu}
          aria-label="Close menu"
        >
          <MdClose />
        </button>
        <ul className="mobile-nav">
          <li>
            <Link
              to="/"
              className={`mobile-nav-link ${getActiveClass('/')}`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/popular"
              className={`mobile-nav-link ${getActiveClass('/popular')}`}
              onClick={closeMobileMenu}
            >
              Popular
            </Link>
          </li>
          <li>
            <Link
              to="/search"
              className={`mobile-nav-link ${getActiveClass('/search')}`}
              onClick={closeMobileMenu}
            >
              Search
            </Link>
          </li>
          <li>
            <Link
              to="/account"
              className={`mobile-nav-link ${getActiveClass('/account')}`}
              onClick={closeMobileMenu}
            >
              Account
            </Link>
          </li>
        </ul>
      </div>
    </>
  )
}

export default withRouter(Header)
