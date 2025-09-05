<template>
	<div class="footer-wrap">
		<a class="footer-logo-title" href="/">memeverse</a>
		<div class="footer-main">
			<div class="footer-nav">
				<a class="nav-item" href="" target="_blank">Audit Report</a>
				<a class="nav-item" href="" target="_blank">Privacy Policy</a>
				<a class="nav-item" href="" target="_blank">Terms of Service</a>
			</div>
			<div class="footer-media">
				<p>Community</p>
				<div class="media-list">
					<a class="media-item" href="" target="_blank">
						<svg-icon icon-class="twitter"></svg-icon>
					</a>
					<a class="media-item" href="" target="_blank">
						<svg-icon icon-class="discord"></svg-icon>
					</a>
					<a class="media-item" href="" target="_blank">
						<svg-icon icon-class="email"></svg-icon>
					</a>
				</div>
			</div>
		</div>
	</div>
</template>
<style scoped lang="scss">
.footer-wrap {
	width: 1216px;
	display: flex;
	flex-direction: column;
	padding-top: 56px;
	padding-bottom: 56px;
	gap: 24px;
	font-family: 'Roboto', sans-serif;
}
.footer-logo-title {
	display: block;
	height: 36px;
	width: 300px;
  text-indent: -9999px;
  background: url('@/assets/images/footer-logo.png') no-repeat center left;
  background-size: 300px 36px;
}
.footer-main {
	display: flex;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 24px;
	color: #fff;
}
.footer-nav {
	display: flex;
	align-items: center;
	font-size: 14px;
	line-height: 1.5;
	gap: 40px;
}
.footer-media {
	display: flex;
	align-items: center;
	gap: 36px;
	.media-list {
		display: flex;
		align-items: center;
		gap: 24px;
	}
	.media-item{
		font-size: 30px;
		color: #C0C7CF;
		&:hover {
			color: #FDC91A;
		}
	}
}
</style>