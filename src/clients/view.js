const initClientsPauseButtons = () => {
	document
		.querySelectorAll( '.wp-block-nj-clients .clients-pause' )
		.forEach( ( button ) => {
			if ( button.dataset.clientsPauseReady === 'true' ) {
				return;
			}

			button.dataset.clientsPauseReady = 'true';
			button.addEventListener( 'click', () => {
				const block = button.closest( '.wp-block-nj-clients' );
				const container = block?.querySelector(
					'.clients-scroll-container'
				);

				if ( ! container ) {
					return;
				}

				const paused = button.getAttribute( 'aria-pressed' ) !== 'true';
				button.setAttribute(
					'aria-pressed',
					paused ? 'true' : 'false'
				);
				button.setAttribute(
					'aria-label',
					paused ? 'Play animation' : 'Pause animation'
				);
				container.classList.toggle( 'is-paused', paused );

				const icon = button.querySelector( '[aria-hidden="true"]' );
				if ( icon ) {
					icon.textContent = paused ? '▶' : 'Ⅱ';
				}
			} );
		} );
};

if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', initClientsPauseButtons );
} else {
	initClientsPauseButtons();
}
