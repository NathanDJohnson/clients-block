import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		logos = [],
		logoWidth = 150,
		speedSecondsPerLogo = 2.5,
		paused = false,
	} = attributes;
	const validLogos = logos.filter( ( item ) => item?.url );

	if ( validLogos.length === 0 ) {
		return null;
	}

	const repeatCount = Math.max(
		2,
		Math.ceil( 3840 / Math.max( logoWidth * validLogos.length, 1 ) )
	);
	const blockProps = useBlockProps.save( {
		className: paused ? 'is-paused' : undefined,
		style: {
			'--logo-width': `${ logoWidth }px`,
			'--logo-count': validLogos.length,
			'--logo-speed': `${ validLogos.length * speedSecondsPerLogo }s`,
		},
	} );

	return (
		<section { ...blockProps }>
			<div className="clients-scroll-mask">
				<div className="clients-scroll-container">
					{ Array.from( { length: repeatCount }, ( _, pass ) =>
						validLogos.map( ( logo, index ) => (
							<div
								key={ `${ pass }-${
									logo.id || index
								}-${ index }` }
								className="scroll-item"
								aria-hidden={ pass > 0 ? 'true' : undefined }
							>
								<img
									src={ logo.url }
									srcSet={ logo.srcset || undefined }
									width={ logo.width }
									height={ logo.height }
									alt={ pass === 0 ? logo.alt || '' : '' }
									loading="lazy"
									decoding="async"
								/>
							</div>
						) )
					) }
				</div>
			</div>
		</section>
	);
}