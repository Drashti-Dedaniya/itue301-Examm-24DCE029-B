module.exports = (req, res, next) => {
	const { destinationCity, weightKg, serviceType, originHubId } = req.body || {};
	const validDestination = typeof destinationCity === 'string' && destinationCity.trim().length > 0;
	const validWeight = typeof weightKg === 'number' && Number.isFinite(weightKg);
	const validService = ['standard', 'express'].includes(serviceType);

	if (!validDestination || !validWeight || !validService || !originHubId) {
		return res.status(400).json({
			success: false,
			message: 'destinationCity, numeric weightKg, serviceType and originHubId are required',
		});
	}
	return next();
};
