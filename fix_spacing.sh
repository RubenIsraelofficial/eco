sed -i 's/--spacing-md:/--spacing-spacing-md:/g' src/index.css
sed -i 's/--spacing-xl:/--spacing-spacing-xl:/g' src/index.css
sed -i 's/--spacing-base:/--spacing-spacing-base:/g' src/index.css
sed -i 's/--spacing-sm:/--spacing-spacing-sm:/g' src/index.css
sed -i 's/--spacing-xs:/--spacing-spacing-xs:/g' src/index.css
sed -i 's/--spacing-lg:/--spacing-spacing-lg:/g' src/index.css
sed -i 's/--spacing-container-margin:/--spacing-spacing-container-margin:/g' src/index.css
sed -i 's/--spacing-gutter:/--spacing-spacing-gutter:/g' src/index.css

for f in src/pages/*.tsx; do
  sed -i 's/p-md/p-spacing-md/g' $f
  sed -i 's/p-xl/p-spacing-xl/g' $f
  sed -i 's/p-base/p-spacing-base/g' $f
  sed -i 's/p-sm/p-spacing-sm/g' $f
  sed -i 's/p-xs/p-spacing-xs/g' $f
  sed -i 's/p-lg/p-spacing-lg/g' $f

  sed -i 's/px-md/px-spacing-md/g' $f
  sed -i 's/px-xl/px-spacing-xl/g' $f
  sed -i 's/px-base/px-spacing-base/g' $f
  sed -i 's/px-sm/px-spacing-sm/g' $f
  sed -i 's/px-xs/px-spacing-xs/g' $f
  sed -i 's/px-lg/px-spacing-lg/g' $f

  sed -i 's/py-md/py-spacing-md/g' $f
  sed -i 's/py-xl/py-spacing-xl/g' $f
  sed -i 's/py-base/py-spacing-base/g' $f
  sed -i 's/py-sm/py-spacing-sm/g' $f
  sed -i 's/py-xs/py-spacing-xs/g' $f
  sed -i 's/py-lg/py-spacing-lg/g' $f

  sed -i 's/gap-md/gap-spacing-md/g' $f
  sed -i 's/gap-xl/gap-spacing-xl/g' $f
  sed -i 's/gap-base/gap-spacing-base/g' $f
  sed -i 's/gap-sm/gap-spacing-sm/g' $f
  sed -i 's/gap-xs/gap-spacing-xs/g' $f
  sed -i 's/gap-lg/gap-spacing-lg/g' $f

  sed -i 's/mb-md/mb-spacing-md/g' $f
  sed -i 's/mb-xl/mb-spacing-xl/g' $f
  sed -i 's/mb-base/mb-spacing-base/g' $f
  sed -i 's/mb-sm/mb-spacing-sm/g' $f
  sed -i 's/mb-xs/mb-spacing-xs/g' $f
  sed -i 's/mb-lg/mb-spacing-lg/g' $f

  sed -i 's/mt-md/mt-spacing-md/g' $f
  sed -i 's/mt-xl/mt-spacing-xl/g' $f
  sed -i 's/mt-base/mt-spacing-base/g' $f
  sed -i 's/mt-sm/mt-spacing-sm/g' $f
  sed -i 's/mt-xs/mt-spacing-xs/g' $f
  sed -i 's/mt-lg/mt-spacing-lg/g' $f

  sed -i 's/pt-md/pt-spacing-md/g' $f
  sed -i 's/pt-xl/pt-spacing-xl/g' $f
  sed -i 's/pt-base/pt-spacing-base/g' $f
  sed -i 's/pt-sm/pt-spacing-sm/g' $f
  sed -i 's/pt-xs/pt-spacing-xs/g' $f
  sed -i 's/pt-lg/pt-spacing-lg/g' $f

  sed -i 's/pb-md/pb-spacing-md/g' $f
  sed -i 's/pb-xl/pb-spacing-xl/g' $f
  sed -i 's/pb-base/pb-spacing-base/g' $f
  sed -i 's/pb-sm/pb-spacing-sm/g' $f
  sed -i 's/pb-xs/pb-spacing-xs/g' $f
  sed -i 's/pb-lg/pb-spacing-lg/g' $f

  sed -i 's/pl-md/pl-spacing-md/g' $f
  sed -i 's/pl-xl/pl-spacing-xl/g' $f
  sed -i 's/pl-base/pl-spacing-base/g' $f
  sed -i 's/pl-sm/pl-spacing-sm/g' $f
  sed -i 's/pl-xs/pl-spacing-xs/g' $f
  sed -i 's/pl-lg/pl-spacing-lg/g' $f

  sed -i 's/pr-md/pr-spacing-md/g' $f
  sed -i 's/pr-xl/pr-spacing-xl/g' $f
  sed -i 's/pr-base/pr-spacing-base/g' $f
  sed -i 's/pr-sm/pr-spacing-sm/g' $f
  sed -i 's/pr-xs/pr-spacing-xs/g' $f
  sed -i 's/pr-lg/pr-spacing-lg/g' $f

  sed -i 's/m-md/m-spacing-md/g' $f
  sed -i 's/m-xl/m-spacing-xl/g' $f
  sed -i 's/m-base/m-spacing-base/g' $f
  sed -i 's/m-sm/m-spacing-sm/g' $f
  sed -i 's/m-xs/m-spacing-xs/g' $f
  sed -i 's/m-lg/m-spacing-lg/g' $f

  sed -i 's/mx-md/mx-spacing-md/g' $f
  sed -i 's/mx-xl/mx-spacing-xl/g' $f
  sed -i 's/mx-base/mx-spacing-base/g' $f
  sed -i 's/mx-sm/mx-spacing-sm/g' $f
  sed -i 's/mx-xs/mx-spacing-xs/g' $f
  sed -i 's/mx-lg/mx-spacing-lg/g' $f

  sed -i 's/my-md/my-spacing-md/g' $f
  sed -i 's/my-xl/my-spacing-xl/g' $f
  sed -i 's/my-base/my-spacing-base/g' $f
  sed -i 's/my-sm/my-spacing-sm/g' $f
  sed -i 's/my-xs/my-spacing-xs/g' $f
  sed -i 's/my-lg/my-spacing-lg/g' $f
done
