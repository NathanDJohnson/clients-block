import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		logos = [],
		logoWidth = 150,
		speedSecondsPerLogo = 2.5,
	} = attributes;
	const validLogos = logos.filter( ( item ) => item?.url );

	if ( validLogos.length === 0 ) {
		return null;
	}

	const setWidth = Math.max(
		logoWidth * Math.max( validLogos.length, 1 ),
		1
	);
	const repeatCount = Math.ceil( 3840 / setWidth ) + 1;
	const blockProps = useBlockProps.save( {
		style: {
			'--logo-width': `${ logoWidth }px`,
			'--logo-count': validLogos.length,
			'--logo-speed': `${ validLogos.length * speedSecondsPerLogo }s`,
		},
	} );

	return (
		<section { ...blockProps }>
			<button
				className="clients-pause"
				type="button"
				aria-label="Pause animation"
			>
				<span aria-hidden="true">Ⅱ</span>
			</button>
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
									className={ `wp-image-${ logo.id }` }
									src={ logo.url }
									width={ logo.width }
									height={ logo.height }
									alt={ pass === 0 ? logo.alt || '' : '' }
									loading="lazy"
								/>
							</div>
						) )
					) }
				</div>
			</div>
		</section>
	);
}