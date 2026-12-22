import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { logos = [], logoWidth = 150, speedSecondsPerLogo = 2.5 } = attributes;
	const validLogos = logos.filter( ( item ) => item?.url );

	if ( validLogos.length === 0 ) {
		return null;
	}

	const blockProps = useBlockProps.save( {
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
					{ [ 0, 1 ].map( ( pass ) =>
						validLogos.map( ( logo, index ) => (
							<div
								key={ `${ pass }-${ logo.id || index }-${ index }` }
								className="scroll-item"
								aria-hidden={ pass === 1 ? 'true' : undefined }
							>
								<img
									src={ logo.url }
									alt={ pass === 0 ? logo.alt || '' : '' }
									loading="eager"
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